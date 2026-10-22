create table private.admin_allowlist(email text primary key check(email=lower(email)));
revoke all on private.admin_allowlist from public,anon,authenticated;
grant select on private.admin_allowlist to supabase_auth_admin;
grant all on private.admin_allowlist to service_role;
create or replace function private.before_user_created(event jsonb) returns jsonb
language plpgsql security invoker set search_path='' as $$
declare incoming_email text:=lower(coalesce(event->'user'->>'email',''));
begin
  if incoming_email !~ '^[a-z0-9.!#$%&''*+/=?^_`{|}~-]+@miet\.ac\.in$'
    and not exists(select 1 from private.admin_allowlist a where a.email=incoming_email) then
    return jsonb_build_object('error',jsonb_build_object('http_code',403,'message','Only MIET college accounts can register.'));
  end if;
  return '{}'::jsonb;
end; $$;
revoke all on function private.before_user_created(jsonb) from public,anon,authenticated;
grant execute on function private.before_user_created(jsonb) to supabase_auth_admin;
