create table private.gfg_correction_candidates(
 id uuid primary key default gen_random_uuid(),member_id uuid unique not null references public.members(id)on delete cascade,
 username text not null,requested_at timestamptz not null,baseline_fetched_at timestamptz not null,baseline_score integer not null,baseline_solved integer not null,
 payload jsonb not null,expires_at timestamptz not null,prepared_by uuid references public.members(id)on delete set null
);
create table private.gfg_correction_audit(
 id bigint generated always as identity primary key,member_id uuid not null references public.members(id)on delete cascade,actor_id uuid references public.members(id)on delete set null,
 old_score integer not null,new_score integer not null,old_solved integer not null,new_solved integer not null,reason text not null check(length(reason)between 10 and 500),created_at timestamptz not null default now()
);
alter table private.gfg_correction_candidates enable row level security;
alter table private.gfg_correction_audit enable row level security;
revoke all on private.gfg_correction_candidates,private.gfg_correction_audit from public,anon,authenticated;
grant all on private.gfg_correction_candidates,private.gfg_correction_audit to service_role;
grant usage,select on sequence private.gfg_correction_audit_id_seq to service_role;
create function public.prepare_gfg_correction(p_admin uuid,p_member uuid,p_username text,p_requested_at timestamptz,p_snapshot jsonb)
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
 if (select count(*) from private.gfg_correction_candidates where member_id<>p_member)>=20 then raise exception 'Correction queue capacity reached';end if;
 delete from private.gfg_correction_candidates where member_id=p_member;
 insert into private.gfg_correction_candidates(member_id,username,requested_at,baseline_fetched_at,baseline_score,baseline_solved,payload,expires_at,prepared_by)values(p_member,p_username,p_requested_at,prior.fetched_at,prior.score,prior.solved,p_snapshot,now()+interval '15 minutes',p_admin)returning * into c;
 return jsonb_build_object('id',c.id,'memberId',c.member_id,'username',c.username,'oldScore',prior.score,'newScore',(p_snapshot->>'score')::integer,'oldSolved',prior.solved,'newSolved',(p_snapshot->>'solved')::integer,'expiresAt',c.expires_at);
end;$$;
create function public.apply_gfg_correction(p_admin uuid,p_candidate uuid,p_reason text)
returns void language plpgsql security invoker set search_path='' as $$
declare c private.gfg_correction_candidates%rowtype;
begin
 perform pg_advisory_xact_lock(102266);
 if not exists(select 1 from public.members where id=p_admin and active and is_admin)then raise exception 'Admin required';end if;
 if p_reason is null or length(btrim(p_reason))not between 10 and 500 then raise exception 'Correction reason must be10 to500 characters';end if;
 select * into c from private.gfg_correction_candidates where id=p_candidate for update;
 if not found or c.expires_at<now()then raise exception 'Correction expired or changed';end if;
 if not exists(select 1 from public.gfg_links l join public.gfg_stats s on s.member_id=l.member_id join public.members m on m.id=l.member_id where l.member_id=c.member_id and m.active and l.username=c.username and l.requested_at=c.requested_at and l.status='approved' and l.control_verified and l.email_verified and s.fetched_at=c.baseline_fetched_at and s.score=c.baseline_score and s.solved=c.baseline_solved)then raise exception 'Data changed; fetch a new comparison';end if;
 delete from public.gfg_stats where member_id=c.member_id;
 perform public.store_snapshot(c.member_id,c.username,(c.payload->>'score')::integer,(c.payload->>'solved')::integer,c.payload->'difficulty',c.payload->'problems');
 insert into private.gfg_correction_audit(member_id,actor_id,old_score,new_score,old_solved,new_solved,reason)values(c.member_id,p_admin,c.baseline_score,(c.payload->>'score')::integer,c.baseline_solved,(c.payload->>'solved')::integer,btrim(p_reason));
 update public.refresh_leases set token=null,locked_until=now() where member_id=c.member_id;
 delete from private.gfg_correction_candidates where id=p_candidate;
end;$$;
create function public.list_gfg_corrections(p_admin uuid)returns setof jsonb language plpgsql security invoker set search_path='' as $$
begin
 if not exists(select 1 from public.members where id=p_admin and active and is_admin)then raise exception 'Admin required';end if;
 return query select jsonb_build_object('id',c.id,'memberId',c.member_id,'username',c.username,'oldScore',c.baseline_score,'newScore',(c.payload->>'score')::integer,'oldSolved',c.baseline_solved,'newSolved',(c.payload->>'solved')::integer,'expiresAt',c.expires_at)from private.gfg_correction_candidates c where c.expires_at>now() order by c.expires_at limit 20;
end;$$;
create function public.cleanup_gfg_corrections()returns void language plpgsql security invoker set search_path='' as $$
begin delete from private.gfg_correction_candidates where expires_at<now();delete from private.gfg_correction_audit where created_at<now()-interval '90 days';end;$$;
revoke all on function public.prepare_gfg_correction(uuid,uuid,text,timestamptz,jsonb),public.apply_gfg_correction(uuid,uuid,text),public.list_gfg_corrections(uuid),public.cleanup_gfg_corrections() from public,anon,authenticated;
grant execute on function public.prepare_gfg_correction(uuid,uuid,text,timestamptz,jsonb),public.apply_gfg_correction(uuid,uuid,text),public.list_gfg_corrections(uuid),public.cleanup_gfg_corrections() to service_role;
