alter table public.refresh_leases add column token uuid, add column link_requested_at timestamptz;

create function public.claim_gfg_refresh(p_member uuid,p_username text,p_requested_at timestamptz)
returns table(token uuid,next_allowed_at timestamptz) language plpgsql security invoker set search_path='' as $$
declare prior public.refresh_leases%rowtype; fresh uuid;
begin
 perform pg_advisory_xact_lock(102266);
 if not exists(select 1 from public.members m join public.gfg_links l on l.member_id=m.id where m.id=p_member and m.active and l.username=p_username and l.requested_at=p_requested_at and l.status='approved' and l.control_verified and l.email_verified)then raise exception 'Profile link changed or is not verified';end if;
 select * into prior from public.refresh_leases r where r.member_id=p_member;
 if found and prior.link_requested_at=p_requested_at and (prior.locked_until>now() or prior.last_requested_at>now()-interval '30 minutes') then
  return query select null::uuid,greatest(prior.locked_until,prior.last_requested_at+interval '30 minutes');return;
 end if;
 fresh=gen_random_uuid();
 insert into public.refresh_leases(member_id,locked_until,last_requested_at,token,link_requested_at)values(p_member,now()+interval '2 minutes',now(),fresh,p_requested_at)
 on conflict(member_id)do update set locked_until=excluded.locked_until,last_requested_at=excluded.last_requested_at,token=excluded.token,link_requested_at=excluded.link_requested_at;
 return query select fresh,now()+interval '30 minutes';
end;$$;

create function public.commit_gfg_refresh(p_member uuid,p_token uuid,p_username text,p_requested_at timestamptz,p_score integer,p_solved integer,p_difficulty jsonb,p_problems jsonb)
returns void language plpgsql security invoker set search_path='' as $$
begin
 perform pg_advisory_xact_lock(102266);
 if not exists(select 1 from public.refresh_leases r join public.gfg_links l on l.member_id=r.member_id where r.member_id=p_member and r.token=p_token and r.locked_until>now() and r.link_requested_at=p_requested_at and l.username=p_username and l.requested_at=p_requested_at) then raise exception 'Refresh changed; reload the current profile';end if;
 perform public.store_snapshot(p_member,p_username,p_score,p_solved,p_difficulty,p_problems);
 update public.refresh_leases set token=null,locked_until=now() where member_id=p_member and token=p_token;
end;$$;

create function public.fail_gfg_refresh(p_member uuid,p_token uuid,p_username text,p_requested_at timestamptz,p_note text)
returns boolean language plpgsql security invoker set search_path='' as $$
begin
 perform pg_advisory_xact_lock(102266);
 if not exists(select 1 from public.refresh_leases r join public.gfg_links l on l.member_id=r.member_id where r.member_id=p_member and r.token=p_token and r.link_requested_at=p_requested_at and l.username=p_username and l.requested_at=p_requested_at)then return false;end if;
 update public.gfg_stats set status='stale',last_error=left(p_note,180) where member_id=p_member;
 update public.refresh_leases set locked_until=now(),token=null where member_id=p_member and token=p_token;
 return true;
end;$$;
revoke all on function public.claim_gfg_refresh(uuid,text,timestamptz),public.commit_gfg_refresh(uuid,uuid,text,timestamptz,integer,integer,jsonb,jsonb),public.fail_gfg_refresh(uuid,uuid,text,timestamptz,text) from public,anon,authenticated;
grant execute on function public.claim_gfg_refresh(uuid,text,timestamptz),public.commit_gfg_refresh(uuid,uuid,text,timestamptz,integer,integer,jsonb,jsonb),public.fail_gfg_refresh(uuid,uuid,text,timestamptz,text) to service_role;
