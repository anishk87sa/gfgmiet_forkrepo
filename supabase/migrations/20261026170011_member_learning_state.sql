create table public.learning_progress(member_id uuid not null references public.members(id)on delete cascade,milestone_id text not null check(milestone_id~'^[a-z0-9-]{1,128}$'),completed_at timestamptz not null default now(),primary key(member_id,milestone_id));
create table public.member_bookmarks(member_id uuid not null references public.members(id)on delete cascade,resource_id text not null check(resource_id~'^[a-z0-9-]{1,80}$'),created_at timestamptz not null default now(),primary key(member_id,resource_id));
alter table public.learning_progress enable row level security;alter table public.member_bookmarks enable row level security;
revoke all on public.learning_progress,public.member_bookmarks from public,anon,authenticated;
grant select on public.learning_progress,public.member_bookmarks to authenticated;
grant all on public.learning_progress,public.member_bookmarks to service_role;
create policy own_learning on public.learning_progress for select to authenticated using(member_id=(select auth.uid()));
create policy own_bookmarks on public.member_bookmarks for select to authenticated using(member_id=(select auth.uid()));
create function public.set_learning_progress(p_member uuid,p_milestone text,p_completed boolean)returns void language plpgsql security invoker set search_path='' as $$
begin
 perform 1 from public.members where id=p_member and active for update;if not found then raise exception 'Active membership required';end if;
 if p_completed is null or p_milestone is null or p_milestone!~'^[a-z0-9-]{1,128}$'then raise exception 'Invalid milestone';end if;
 if p_completed then
  if not exists(select 1 from public.learning_progress where member_id=p_member and milestone_id=p_milestone)and(select count(*)from public.learning_progress where member_id=p_member)>=128 then raise exception 'Learning limit reached';end if;
  insert into public.learning_progress(member_id,milestone_id)values(p_member,p_milestone)on conflict do nothing;
 else delete from public.learning_progress where member_id=p_member and milestone_id=p_milestone;end if;
end;$$;
create function public.set_learning_bookmark(p_member uuid,p_resource text,p_saved boolean)returns void language plpgsql security invoker set search_path='' as $$
begin
 perform 1 from public.members where id=p_member and active for update;if not found then raise exception 'Active membership required';end if;
 if p_saved is null or p_resource is null or p_resource!~'^[a-z0-9-]{1,80}$'then raise exception 'Invalid resource';end if;
 if p_saved then
  if not exists(select 1 from public.member_bookmarks where member_id=p_member and resource_id=p_resource)and(select count(*)from public.member_bookmarks where member_id=p_member)>=100 then raise exception 'Bookmark limit reached';end if;
  insert into public.member_bookmarks(member_id,resource_id)values(p_member,p_resource)on conflict do nothing;
 else delete from public.member_bookmarks where member_id=p_member and resource_id=p_resource;end if;
end;$$;
create function public.import_learning_state(p_member uuid,p_completed text[],p_bookmarks text[])returns void language plpgsql security invoker set search_path='' as $$
begin
 perform 1 from public.members where id=p_member and active for update;if not found then raise exception 'Active membership required';end if;
 if p_completed is null or p_bookmarks is null or cardinality(p_completed)>128 or cardinality(p_bookmarks)>100 then raise exception 'Import bounds exceeded';end if;
 if exists(select 1 from unnest(p_completed)x where x is null or x!~'^[a-z0-9-]{1,128}$')or exists(select 1 from unnest(p_bookmarks)x where x is null or x!~'^[a-z0-9-]{1,80}$')then raise exception 'Invalid learning ids';end if;
 if(select count(*)from(select milestone_id from public.learning_progress where member_id=p_member union select unnest(p_completed))q)>128 or(select count(*)from(select resource_id from public.member_bookmarks where member_id=p_member union select unnest(p_bookmarks))q)>100 then raise exception 'Saved learning limit reached';end if;
 insert into public.learning_progress(member_id,milestone_id)select p_member,x from(select distinct unnest(p_completed)x)q on conflict do nothing;
 insert into public.member_bookmarks(member_id,resource_id)select p_member,x from(select distinct unnest(p_bookmarks)x)q on conflict do nothing;
end;$$;
revoke all on function public.set_learning_progress(uuid,text,boolean),public.set_learning_bookmark(uuid,text,boolean),public.import_learning_state(uuid,text[],text[])from public,anon,authenticated;
grant execute on function public.set_learning_progress(uuid,text,boolean),public.set_learning_bookmark(uuid,text,boolean),public.import_learning_state(uuid,text[],text[])to service_role;
