create schema if not exists private;
create function private.before_user_created(event jsonb) returns jsonb
language plpgsql security invoker set search_path = '' as $$
begin
  if coalesce(event->'user'->>'email','') !~* '^[a-z0-9.!#$%&''*+/=?^_`{|}~-]+@miet\.ac\.in$' then
    return jsonb_build_object('error', jsonb_build_object('http_code',403,'message','Only MIET college email accounts can register.'));
  end if;
  return '{}'::jsonb;
end; $$;
revoke all on function private.before_user_created(jsonb) from public, anon, authenticated;
grant usage on schema private to supabase_auth_admin;
grant execute on function private.before_user_created(jsonb) to supabase_auth_admin;

create table public.members (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check(length(display_name) between 1 and 80),
  is_admin boolean not null default false,
  public_visible boolean not null default false,
  active boolean not null default true,
  created_at timestamptz not null default now()
);
create table public.gfg_links (
  member_id uuid primary key references public.members(id) on delete cascade,
  username text not null unique check(username ~ '^[a-z0-9_-]{2,50}$'),
  control_verified boolean not null default false,
  email_verified boolean not null default false,
  status text not null default 'pending' check(status in ('pending','approved','rejected')),
  requested_at timestamptz not null default now()
);
create table public.gfg_stats (
  member_id uuid primary key references public.members(id) on delete cascade,
  score integer not null check(score>=0), solved integer not null check(solved>=0),
  difficulty jsonb not null default '{}', fetched_at timestamptz not null default now(),
  status text not null default 'ok', last_error text
);
create table public.problem_catalog (
  id integer generated always as identity primary key,
  slug text not null unique check(length(slug) between 1 and 150),
  title text not null check(length(title) between 1 and 250),
  difficulty text not null check(difficulty in ('School','Basic','Easy','Medium','Hard'))
);
create table public.member_solved (
  member_id uuid primary key references public.members(id) on delete cascade,
  problem_ids integer[] not null default '{}',
  check(cardinality(problem_ids)<=20000)
);
create table public.metric_history (
  member_id uuid not null references public.members(id) on delete cascade,
  day date not null default current_date, score integer not null, solved integer not null,
  primary key(member_id,day)
);
create table public.verification_reviews (
  id bigint generated always as identity primary key,
  member_id uuid not null references public.members(id) on delete cascade,
  reviewer_id uuid references public.members(id) on delete set null,
  decision text not null check(decision in ('approved','rejected')),
  method text not null check(length(method) between 10 and 500),
  reviewed_at timestamptz not null default now()
);
create index verification_member_idx on public.verification_reviews(member_id);
create table public.refresh_leases (
  member_id uuid primary key references public.members(id) on delete cascade,
  locked_until timestamptz not null, last_requested_at timestamptz not null default now()
);
create table public.leaderboard_entries (
  member_id uuid primary key references public.members(id) on delete cascade,
  display_name text not null, username text not null unique,
  score integer not null, solved integer not null,
  score_rank bigint not null, solved_rank bigint not null,
  updated_at timestamptz not null
);
create index leaderboard_score_idx on public.leaderboard_entries(score desc,solved desc,username asc);
create index leaderboard_solved_idx on public.leaderboard_entries(solved desc,score desc,username asc);

alter table public.members enable row level security;
alter table public.gfg_links enable row level security;
alter table public.gfg_stats enable row level security;
alter table public.problem_catalog enable row level security;
alter table public.member_solved enable row level security;
alter table public.metric_history enable row level security;
alter table public.verification_reviews enable row level security;
alter table public.refresh_leases enable row level security;
alter table public.leaderboard_entries enable row level security;

revoke all on all tables in schema public from anon,authenticated;
grant usage on schema public to anon,authenticated,service_role;
grant select on public.members,public.gfg_links,public.gfg_stats,public.member_solved,public.metric_history to authenticated;
grant select on public.problem_catalog to authenticated;
grant select(display_name,username,score,solved,score_rank,solved_rank,updated_at) on public.leaderboard_entries to anon,authenticated;
create policy own_member on public.members for select to authenticated using(id=(select auth.uid()) and active);
create policy own_link on public.gfg_links for select to authenticated using(member_id=(select auth.uid()));
create policy own_stats on public.gfg_stats for select to authenticated using(member_id=(select auth.uid()));
create policy own_solved on public.member_solved for select to authenticated using(member_id=(select auth.uid()));
create policy own_history on public.metric_history for select to authenticated using(member_id=(select auth.uid()));
create policy catalog_read on public.problem_catalog for select to authenticated using(true);
create policy public_ranking on public.leaderboard_entries for select to anon,authenticated using(true);
grant all on all tables in schema public to service_role;
grant usage,select on all sequences in schema public to service_role;

create function private.rebuild_leaderboard() returns void language plpgsql security invoker set search_path='' as $$
begin
  delete from public.leaderboard_entries;
  insert into public.leaderboard_entries
  select m.id,m.display_name,l.username,s.score,s.solved,
    rank() over(order by s.score desc,s.solved desc),
    rank() over(order by s.solved desc,s.score desc),s.fetched_at
  from public.members m join public.gfg_links l on l.member_id=m.id join public.gfg_stats s on s.member_id=m.id
  where m.active and m.public_visible and l.status='approved' and l.control_verified and l.email_verified;
end; $$;
revoke all on function private.rebuild_leaderboard() from public,anon,authenticated;
grant usage on schema private to service_role;
grant execute on function private.rebuild_leaderboard() to service_role;

-- Only server-held credentials can invoke mutations. RLS remains the member-read boundary.
create function public.refresh_ranking() returns void language sql security invoker set search_path='' as $$ select private.rebuild_leaderboard() $$;
revoke all on function public.refresh_ranking() from public,anon,authenticated;
grant execute on function public.refresh_ranking() to service_role;

create function public.get_solved_page(owner_id uuid, page_offset integer default 0, search_query text default '')
returns table(title text,slug text,difficulty text) language sql security invoker set search_path='' as $$
  select c.title,c.slug,c.difficulty from public.member_solved s
  cross join lateral unnest(s.problem_ids) as p(id) join public.problem_catalog c on c.id=p.id
  where s.member_id=owner_id and (owner_id=(select auth.uid()) or current_user='service_role')
  and c.title ilike '%'||left(search_query,100)||'%'
  order by c.id limit 50 offset greatest(0,least(page_offset,20000))
$$;
revoke all on function public.get_solved_page(uuid,integer,text) from public,anon;
grant execute on function public.get_solved_page(uuid,integer,text) to authenticated,service_role;
