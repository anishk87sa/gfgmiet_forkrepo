-- Pending entries cannot permanently reserve somebody else's GFG username.
alter table public.gfg_links drop constraint gfg_links_username_key;
create unique index approved_gfg_username on public.gfg_links(username) where status='approved';

create function public.set_member_settings(p_member uuid,p_name text,p_visible boolean)
returns void language plpgsql security invoker set search_path='' as $$
begin
  perform pg_advisory_xact_lock(102266);
  update public.members set display_name=btrim(p_name),public_visible=p_visible where id=p_member and active;
  perform private.rebuild_leaderboard();
end; $$;

create function public.claim_refresh(p_member uuid) returns boolean language plpgsql security invoker set search_path='' as $$
declare n integer;
begin
  insert into public.refresh_leases(member_id,locked_until,last_requested_at) values(p_member,now()+interval '2 minutes',now())
  on conflict(member_id) do update set locked_until=excluded.locked_until,last_requested_at=excluded.last_requested_at
  where public.refresh_leases.locked_until<now() and public.refresh_leases.last_requested_at<now()-interval '30 minutes';
  get diagnostics n=row_count;return n=1;
end; $$;

create function public.store_snapshot(p_member uuid,p_username text,p_score integer,p_solved integer,p_difficulty jsonb,p_problems jsonb)
returns void language plpgsql security invoker set search_path='' as $$
declare ids integer[];
begin
  if not exists(select 1 from public.members m join public.gfg_links l on l.member_id=m.id where m.id=p_member and m.active and l.username=p_username) then raise exception 'Profile link is not current'; end if;
  if jsonb_array_length(p_problems)>20000 or jsonb_array_length(p_problems)<>p_solved then raise exception 'Complete problem history required'; end if;
  perform pg_advisory_xact_lock(102266);
  insert into public.problem_catalog(slug,title,difficulty)
    select distinct on (r.slug) r.slug,r.title,r.difficulty from jsonb_to_recordset(p_problems) as r(slug text,title text,difficulty text)
    on conflict(slug) do update set title=excluded.title,difficulty=excluded.difficulty;
  select coalesce(array_agg(c.id order by c.id),'{}') into ids from public.problem_catalog c join (select distinct r.slug from jsonb_to_recordset(p_problems) r(slug text)) q on c.slug=q.slug;
  insert into public.member_solved(member_id,problem_ids)values(p_member,ids)on conflict(member_id)do update set problem_ids=excluded.problem_ids;
  insert into public.gfg_stats(member_id,score,solved,difficulty,fetched_at,status,last_error)values(p_member,p_score,p_solved,p_difficulty,now(),'ok',null)
    on conflict(member_id)do update set score=excluded.score,solved=excluded.solved,difficulty=excluded.difficulty,fetched_at=excluded.fetched_at,status='ok',last_error=null;
  insert into public.metric_history(member_id,day,score,solved)values(p_member,current_date,p_score,p_solved)on conflict(member_id,day)do update set score=excluded.score,solved=excluded.solved;
  delete from public.metric_history where day<current_date-29;
  update public.refresh_leases set locked_until=now() where member_id=p_member;
  perform private.rebuild_leaderboard();
end; $$;

create function public.review_link(p_admin uuid,p_member uuid,p_decision text,p_control boolean,p_email boolean,p_method text)
returns void language plpgsql security invoker set search_path='' as $$
begin
  if not exists(select 1 from public.members where id=p_admin and active and is_admin) then raise exception 'Admin required'; end if;
  if p_decision not in ('approved','rejected') or (p_decision='approved' and not(p_control and p_email)) then raise exception 'Both ownership and matching email must be verified'; end if;
  perform pg_advisory_xact_lock(102266);
  update public.gfg_links set status=p_decision,control_verified=p_control,email_verified=p_email where member_id=p_member;
  if not found then raise exception 'No profile link to review'; end if;
  insert into public.verification_reviews(member_id,reviewer_id,decision,method) values(p_member,p_admin,p_decision,p_method);
  perform private.rebuild_leaderboard();
end; $$;

create function public.link_profile(p_member uuid,p_username text) returns void language plpgsql security invoker set search_path='' as $$
begin
  if not exists(select 1 from public.members where id=p_member and active) then raise exception 'Active membership required';end if;
  if exists(select 1 from public.gfg_links where member_id=p_member and requested_at>now()-interval '30 minutes')then raise exception 'Please wait 30 minutes before changing your profile link';end if;
  perform pg_advisory_xact_lock(102266);
  insert into public.gfg_links(member_id,username)values(p_member,p_username)on conflict(member_id)do update set username=excluded.username,status='pending',control_verified=false,email_verified=false,requested_at=now();
  delete from public.gfg_stats where member_id=p_member;
  delete from public.member_solved where member_id=p_member;
  delete from public.metric_history where member_id=p_member;
  perform private.rebuild_leaderboard();
end; $$;

create function public.remove_membership(p_member uuid) returns void language plpgsql security invoker set search_path='' as $$
begin perform pg_advisory_xact_lock(102266);delete from public.members where id=p_member;perform private.rebuild_leaderboard();end; $$;

revoke all on function public.set_member_settings(uuid,text,boolean),public.claim_refresh(uuid),public.store_snapshot(uuid,text,integer,integer,jsonb,jsonb),public.review_link(uuid,uuid,text,boolean,boolean,text),public.link_profile(uuid,text),public.remove_membership(uuid) from public,anon,authenticated;
grant execute on function public.set_member_settings(uuid,text,boolean),public.claim_refresh(uuid),public.store_snapshot(uuid,text,integer,integer,jsonb,jsonb),public.review_link(uuid,uuid,text,boolean,boolean,text),public.link_profile(uuid,text),public.remove_membership(uuid) to service_role;
