alter table public.gfg_stats add column source text not null default 'gfg_sync' check(source in ('gfg_sync','verified_import'));
alter table public.leaderboard_entries add column source text not null default 'gfg_sync' check(source in ('gfg_sync','verified_import'));
grant select(source)on public.leaderboard_entries to anon,authenticated;
alter table private.gfg_correction_audit add column source_kind text not null default 'correction' check(source_kind in ('correction','import'));
create or replace function private.rebuild_leaderboard()returns void language plpgsql security invoker set search_path='' as $$
begin
 delete from public.leaderboard_entries;
 insert into public.leaderboard_entries(member_id,display_name,username,score,solved,score_rank,solved_rank,updated_at,source)
 select m.id,m.display_name,l.username,s.score,s.solved,rank()over(order by s.score desc),rank()over(order by s.solved desc),s.fetched_at,s.source
 from public.members m join public.gfg_links l on l.member_id=m.id join public.gfg_stats s on s.member_id=m.id
 where m.active and not m.is_admin and m.public_visible and l.status='approved' and l.control_verified and l.email_verified;
end;$$;
create or replace function public.store_snapshot(p_member uuid,p_username text,p_score integer,p_solved integer,p_difficulty jsonb,p_problems jsonb)
returns void language plpgsql security invoker set search_path='' as $$
declare ids integer[];
begin
  perform pg_advisory_xact_lock(102266);
  if not exists(select 1 from public.members m join public.gfg_links l on l.member_id=m.id where m.id=p_member and m.active and l.username=p_username and l.status='approved' and l.control_verified and l.email_verified) then raise exception 'Profile link is not current and verified'; end if;
  if exists(select 1 from public.gfg_stats where member_id=p_member and (score>p_score or solved>p_solved)) then raise exception 'GFG totals decreased; organizer review is required'; end if;
  if jsonb_array_length(p_problems)>20000 or jsonb_array_length(p_problems)<>p_solved then raise exception 'Complete problem history required'; end if;
  insert into public.problem_catalog(slug,title,difficulty)
    select distinct on (r.slug) r.slug,r.title,r.difficulty from jsonb_to_recordset(p_problems) as r(slug text,title text,difficulty text)
    on conflict(slug) do update set title=excluded.title,difficulty=excluded.difficulty;
  select coalesce(array_agg(c.id order by c.id),'{}') into ids from public.problem_catalog c join (select distinct r.slug from jsonb_to_recordset(p_problems) r(slug text)) q on c.slug=q.slug;
  insert into public.member_solved(member_id,problem_ids)values(p_member,ids)on conflict(member_id)do update set problem_ids=excluded.problem_ids;
  insert into public.gfg_stats(member_id,score,solved,difficulty,fetched_at,status,last_error)values(p_member,p_score,p_solved,p_difficulty,now(),'ok',null)
    on conflict(member_id)do update set score=excluded.score,solved=excluded.solved,difficulty=excluded.difficulty,fetched_at=excluded.fetched_at,status='ok',last_error=null,source='gfg_sync';
  insert into public.metric_history(member_id,day,score,solved)values(p_member,(now() at time zone 'UTC')::date,p_score,p_solved)on conflict(member_id,day)do update set score=excluded.score,solved=excluded.solved;
  delete from public.metric_history where day<(now() at time zone 'UTC')::date-29;
  update public.refresh_leases set locked_until=now() where member_id=p_member;
  perform private.rebuild_leaderboard();
end; $$;


create table private.gfg_imports(
 id uuid primary key default gen_random_uuid(),member_id uuid unique not null references public.members(id)on delete cascade,
 username text not null,link_requested_at timestamptz not null,baseline_fetched_at timestamptz,baseline_score integer,baseline_solved integer,
 payload jsonb,status text not null check(status in ('pending','approved','rejected','expired')),
 submitted_at timestamptz not null default now(),expires_at timestamptz not null,reviewed_at timestamptz,reviewer_id uuid references public.members(id)on delete set null,
 review_reason text check(review_reason is null or length(review_reason)between 10 and 500),check((status='pending')=(payload is not null))
);
alter table private.gfg_imports enable row level security;
revoke all on private.gfg_imports from public,anon,authenticated;
grant all on private.gfg_imports to service_role;
create function public.submit_gfg_import(p_member uuid,p_username text,p_requested_at timestamptz,p_snapshot jsonb)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare prior public.gfg_stats%rowtype;previous private.gfg_imports%rowtype;fresh uuid;
begin
 perform pg_advisory_xact_lock(102266);
 if not exists(select 1 from public.members m join public.gfg_links l on l.member_id=m.id where m.id=p_member and m.active and not m.is_admin and l.username=p_username and l.requested_at=p_requested_at and l.status='approved' and l.control_verified and l.email_verified)then raise exception 'Current verified student profile required';end if;
 if p_snapshot->>'username' is distinct from p_username or p_snapshot->>'complete' is distinct from 'true' or jsonb_typeof(p_snapshot->'problems') is distinct from 'array' or coalesce(p_snapshot->>'score','')!~'^[0-9]{1,9}$' or coalesce(p_snapshot->>'solved','')!~'^[0-9]{1,5}$' then raise exception 'Complete validated import required';end if;
 if (p_snapshot->>'score')::integer>100000000 or (p_snapshot->>'solved')::integer>20000 or jsonb_array_length(p_snapshot->'problems')<>(p_snapshot->>'solved')::integer or octet_length(p_snapshot::text)>3145728 or(select count(distinct item->>'slug')from jsonb_array_elements(p_snapshot->'problems')item)<>(p_snapshot->>'solved')::integer then raise exception 'Import size or count exceeds budget';end if;
 select * into previous from private.gfg_imports where member_id=p_member;
 if found and previous.submitted_at>now()-interval '30 minutes' then raise exception 'Please wait 30 minutes before submitting another import';end if;
 if exists(select 1 from private.gfg_correction_candidates where member_id=p_member and expires_at>now())then raise exception 'Organizer correction is already pending';end if;
 update private.gfg_imports set status='expired',payload=null where status='pending' and expires_at<now();
 if (select count(*)from private.gfg_imports where status='pending' and member_id<>p_member)+(select count(*)from private.gfg_correction_candidates where expires_at>now())>=20 then raise exception 'Import queue capacity reached';end if;
 if public.database_usage_bytes()+octet_length(p_snapshot::text)>400000000 then raise exception 'Import storage budget reached';end if;
 select * into prior from public.gfg_stats where member_id=p_member;
 fresh=gen_random_uuid();
 insert into private.gfg_imports(id,member_id,username,link_requested_at,baseline_fetched_at,baseline_score,baseline_solved,payload,status,expires_at)values(fresh,p_member,p_username,p_requested_at,prior.fetched_at,prior.score,prior.solved,p_snapshot,'pending',now()+interval '48 hours')
 on conflict(member_id)do update set id=excluded.id,username=excluded.username,link_requested_at=excluded.link_requested_at,baseline_fetched_at=excluded.baseline_fetched_at,baseline_score=excluded.baseline_score,baseline_solved=excluded.baseline_solved,payload=excluded.payload,status='pending',submitted_at=now(),expires_at=excluded.expires_at,reviewed_at=null,reviewer_id=null,review_reason=null;
 return jsonb_build_object('id',fresh,'status','pending');
end;$$;
create function public.review_gfg_import(p_admin uuid,p_import uuid,p_decision text,p_reason text)
returns void language plpgsql security invoker set search_path='' as $$
declare c private.gfg_imports%rowtype;
begin
 perform pg_advisory_xact_lock(102266);
 if not exists(select 1 from public.members where id=p_admin and active and is_admin)then raise exception 'Admin required';end if;
 if p_decision not in('approved','rejected')or p_reason is null or length(btrim(p_reason))not between 10 and 500 then raise exception 'Decision and review reason required';end if;
 select * into c from private.gfg_imports where id=p_import for update;
 if not found or c.status<>'pending' or c.expires_at<now()then raise exception 'Import expired or already reviewed; request changed';end if;
 if p_decision='approved' then
  if not exists(select 1 from public.members m join public.gfg_links l on l.member_id=m.id where m.id=c.member_id and m.active and not m.is_admin and l.username=c.username and l.requested_at=c.link_requested_at and l.status='approved' and l.control_verified and l.email_verified)then raise exception 'Profile link changed';end if;
  if c.baseline_fetched_at is null then
   if exists(select 1 from public.gfg_stats where member_id=c.member_id)then raise exception 'Saved data changed; request a new import';end if;
  elsif not exists(select 1 from public.gfg_stats where member_id=c.member_id and fetched_at=c.baseline_fetched_at and score=c.baseline_score and solved=c.baseline_solved)then raise exception 'Saved data changed; request a new import';end if;
  delete from public.gfg_stats where member_id=c.member_id;
  perform public.store_snapshot(c.member_id,c.username,(c.payload->>'score')::integer,(c.payload->>'solved')::integer,c.payload->'difficulty',c.payload->'problems');
  update public.gfg_stats set source='verified_import' where member_id=c.member_id;
  update public.refresh_leases set token=null,locked_until=now()where member_id=c.member_id;
  insert into private.gfg_correction_audit(member_id,actor_id,old_score,new_score,old_solved,new_solved,reason,source_kind)values(c.member_id,p_admin,coalesce(c.baseline_score,0),(c.payload->>'score')::integer,coalesce(c.baseline_solved,0),(c.payload->>'solved')::integer,btrim(p_reason),'import');
  perform private.rebuild_leaderboard();
 end if;
 update private.gfg_imports set status=p_decision,payload=null,reviewed_at=now(),reviewer_id=p_admin,review_reason=btrim(p_reason)where id=p_import;
end;$$;
create function public.get_member_gfg_import(p_member uuid)returns jsonb language sql security invoker set search_path='' as $$
 select jsonb_build_object('id',id,'status',case when status='pending' and expires_at<now()then 'expired'else status end,'submittedAt',submitted_at,'expiresAt',expires_at,'reviewedAt',reviewed_at,'reason',review_reason)from private.gfg_imports where member_id=p_member;
$$;
create function public.list_gfg_imports(p_admin uuid)returns setof jsonb language plpgsql security invoker set search_path='' as $$
begin
 if not exists(select 1 from public.members where id=p_admin and active and is_admin)then raise exception 'Admin required';end if;
 return query select jsonb_build_object('id',id,'username',username,'score',(payload->>'score')::integer,'solved',(payload->>'solved')::integer,'submittedAt',submitted_at)from private.gfg_imports where status='pending' and expires_at>now()order by submitted_at limit 20;
end;$$;
create function public.get_gfg_import(p_admin uuid,p_import uuid,p_offset integer default 0)returns jsonb language plpgsql security invoker set search_path='' as $$
declare c private.gfg_imports%rowtype;items jsonb;off integer;
begin
 if not exists(select 1 from public.members where id=p_admin and active and is_admin)then raise exception 'Admin required';end if;
 select * into c from private.gfg_imports where id=p_import and status='pending' and expires_at>now();if not found then return null;end if;
 off=greatest(0,least(p_offset,20000));
 select coalesce(jsonb_agg(item order by n),'[]'::jsonb)into items from jsonb_array_elements(c.payload->'problems')with ordinality t(item,n)where n>off and n<=off+50;
 return jsonb_build_object('id',c.id,'username',c.username,'score',(c.payload->>'score')::integer,'solved',(c.payload->>'solved')::integer,'submittedAt',c.submitted_at,'oldScore',c.baseline_score,'oldSolved',c.baseline_solved,'problems',items,'offset',off);
end;$$;
create function public.cleanup_gfg_imports()returns void language plpgsql security invoker set search_path='' as $$
begin
 update private.gfg_imports set status='expired',payload=null where status='pending' and expires_at<now();
 delete from private.gfg_imports where status<>'pending' and submitted_at<now()-interval '90 days';
end;$$;
revoke all on function public.submit_gfg_import(uuid,text,timestamptz,jsonb),public.review_gfg_import(uuid,uuid,text,text),public.get_member_gfg_import(uuid),public.list_gfg_imports(uuid),public.get_gfg_import(uuid,uuid,integer),public.cleanup_gfg_imports()from public,anon,authenticated;
grant execute on function public.submit_gfg_import(uuid,text,timestamptz,jsonb),public.review_gfg_import(uuid,uuid,text,text),public.get_member_gfg_import(uuid),public.list_gfg_imports(uuid),public.get_gfg_import(uuid,uuid,integer),public.cleanup_gfg_imports()to service_role;
create or replace function public.prepare_gfg_correction(p_admin uuid,p_member uuid,p_username text,p_requested_at timestamptz,p_snapshot jsonb)
returns jsonb language plpgsql security invoker set search_path='' as $$
declare prior public.gfg_stats%rowtype;c private.gfg_correction_candidates%rowtype;
begin
 perform pg_advisory_xact_lock(102266);
 if not exists(select 1 from public.members where id=p_admin and active and is_admin)then raise exception 'Admin required';end if;
 if not exists(select 1 from public.members m join public.gfg_links l on l.member_id=m.id where m.id=p_member and m.active and l.username=p_username and l.requested_at=p_requested_at and l.status='approved' and l.control_verified and l.email_verified)then raise exception 'Profile link changed';end if;
 select * into prior from public.gfg_stats where member_id=p_member;if not found then raise exception 'No saved snapshot to correct';end if;
 if p_snapshot->>'username' is distinct from p_username or p_snapshot->>'complete' is distinct from 'true' or coalesce(p_snapshot->>'score','')!~'^[0-9]+$' or coalesce(p_snapshot->>'solved','')!~'^[0-9]+$' then raise exception 'Complete validated snapshot required';end if;
 if (p_snapshot->>'score')::bigint>100000000 or (p_snapshot->>'solved')::integer>20000 or jsonb_array_length(p_snapshot->'problems')<>(p_snapshot->>'solved')::integer or octet_length(p_snapshot::text)>8388608 then raise exception 'Snapshot size or count exceeds budget';end if;
 if public.database_usage_bytes()+octet_length(p_snapshot::text)>400000000 then raise exception 'Correction storage budget reached';end if;
 delete from private.gfg_correction_candidates where expires_at<now();
 if (select count(*) from private.gfg_correction_candidates where member_id<>p_member)+(select count(*) from private.gfg_imports where status='pending' and expires_at>now())>=20 then raise exception 'Correction queue capacity reached';end if;
 delete from private.gfg_correction_candidates where member_id=p_member;
 insert into private.gfg_correction_candidates(member_id,username,requested_at,baseline_fetched_at,baseline_score,baseline_solved,payload,expires_at,prepared_by)values(p_member,p_username,p_requested_at,prior.fetched_at,prior.score,prior.solved,p_snapshot,now()+interval '15 minutes',p_admin)returning * into c;
 return jsonb_build_object('id',c.id,'memberId',c.member_id,'username',c.username,'oldScore',prior.score,'newScore',(p_snapshot->>'score')::integer,'oldSolved',prior.solved,'newSolved',(p_snapshot->>'solved')::integer,'expiresAt',c.expires_at);
end;$$;
