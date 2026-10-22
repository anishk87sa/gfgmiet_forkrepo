create table private.job_state(id boolean primary key default true check(id),after_id uuid);
insert into private.job_state(id) values(true);
grant all on private.job_state to service_role;
create function public.database_usage_bytes() returns bigint language sql security invoker set search_path='' as $$select pg_database_size(current_database())$$;
create function public.get_job_cursor() returns uuid language sql security invoker set search_path='' as $$select after_id from private.job_state where id$$;
create function public.set_job_cursor(p_after uuid) returns void language sql security invoker set search_path='' as $$update private.job_state set after_id=p_after where id$$;
create function public.next_refresh_candidates(p_after uuid default null) returns table(member_id uuid,display_name text,is_admin boolean,public_visible boolean,active boolean) language sql security invoker set search_path='' as $$
select m.id,m.display_name,m.is_admin,m.public_visible,m.active from public.members m join public.gfg_links l on l.member_id=m.id left join public.gfg_stats s on s.member_id=m.id left join public.refresh_leases r on r.member_id=m.id
where m.active and l.status='approved' and l.control_verified and l.email_verified and(p_after is null or m.id>p_after)and(s.fetched_at is null or s.fetched_at<now()-interval '24 hours')and(r.last_requested_at is null or r.last_requested_at<now()-interval '30 minutes')order by m.id limit 100$$;
revoke all on function public.database_usage_bytes(),public.get_job_cursor(),public.set_job_cursor(uuid),public.next_refresh_candidates(uuid) from public,anon,authenticated;
grant execute on function public.database_usage_bytes(),public.get_job_cursor(),public.set_job_cursor(uuid),public.next_refresh_candidates(uuid) to service_role;
