create or replace function private.rebuild_leaderboard()returns void language plpgsql security invoker set search_path='' as $$
begin
 delete from public.leaderboard_entries;
 insert into public.leaderboard_entries
 select m.id,m.display_name,l.username,s.score,s.solved,rank()over(order by s.score desc),rank()over(order by s.solved desc),s.fetched_at
 from public.members m join public.gfg_links l on l.member_id=m.id join public.gfg_stats s on s.member_id=m.id
 where m.active and not m.is_admin and m.public_visible and l.status='approved' and l.control_verified and l.email_verified;
end;$$;
