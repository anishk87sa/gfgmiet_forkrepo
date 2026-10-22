-- Validate after serializing relinks, reviews and snapshot writes.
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
    on conflict(member_id)do update set score=excluded.score,solved=excluded.solved,difficulty=excluded.difficulty,fetched_at=excluded.fetched_at,status='ok',last_error=null;
  insert into public.metric_history(member_id,day,score,solved)values(p_member,current_date,p_score,p_solved)on conflict(member_id,day)do update set score=excluded.score,solved=excluded.solved;
  delete from public.metric_history where day<current_date-29;
  update public.refresh_leases set locked_until=now() where member_id=p_member;
  perform private.rebuild_leaderboard();
end; $$;

drop function public.review_link(uuid,uuid,text,boolean,boolean,text);
create function public.review_link(p_admin uuid,p_member uuid,p_decision text,p_control boolean,p_email boolean,p_method text,p_username text,p_requested_at timestamptz)
returns void language plpgsql security invoker set search_path='' as $$
begin
  if not exists(select 1 from public.members where id=p_admin and active and is_admin) then raise exception 'Admin required'; end if;
  if p_decision not in ('approved','rejected') or (p_decision='approved' and not(p_control and p_email)) then raise exception 'Both ownership and matching email must be verified'; end if;
  perform pg_advisory_xact_lock(102266);
  update public.gfg_links set status=p_decision,control_verified=p_control,email_verified=p_email where member_id=p_member and username=p_username and requested_at=p_requested_at and status='pending';
  if not found then raise exception 'Profile review changed; reload the current request'; end if;
  insert into public.verification_reviews(member_id,reviewer_id,decision,method) values(p_member,p_admin,p_decision,p_method);
  perform private.rebuild_leaderboard();
end; $$;

revoke all on function public.review_link(uuid,uuid,text,boolean,boolean,text,text,timestamptz) from public,anon,authenticated;
grant execute on function public.review_link(uuid,uuid,text,boolean,boolean,text,text,timestamptz) to service_role;
