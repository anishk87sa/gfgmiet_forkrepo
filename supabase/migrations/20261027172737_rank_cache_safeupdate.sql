-- Intentionally replace only the derived public ranking cache.
-- Data API safeupdate requires an explicit predicate even for this trusted rebuild.
create or replace function private.rebuild_leaderboard()returns void language plpgsql security invoker set search_path='' as $$
begin
 delete from public.leaderboard_entries where 1=1;
 insert into public.leaderboard_entries(member_id,display_name,username,score,solved,score_rank,solved_rank,updated_at,source)
 select m.id,m.display_name,l.username,s.score,s.solved,rank()over(order by s.score desc),rank()over(order by s.solved desc),s.fetched_at,s.source
 from public.members m join public.gfg_links l on l.member_id=m.id join public.gfg_stats s on s.member_id=m.id
 where m.active and not m.is_admin and m.public_visible and l.status='approved' and l.control_verified and l.email_verified;
end;$$;
revoke all on function private.rebuild_leaderboard() from public,anon,authenticated;
grant execute on function private.rebuild_leaderboard() to service_role;
