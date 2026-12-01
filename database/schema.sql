-- Optional server-side contact email rate limiting. This does not drop existing
-- data or user records; do not apply unless enabling the contact backend.
create table if not exists public.contact_rate_limits (
  request_hash text primary key check (request_hash ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);

create index if not exists contact_rate_limits_window_idx
  on public.contact_rate_limits (window_started_at);

alter table public.contact_rate_limits enable row level security;
revoke all on public.contact_rate_limits from anon, authenticated;

create or replace function public.allow_contact_submission(request_hash text)
returns boolean
language plpgsql security definer
set search_path = ''
as $$
declare
  v_now timestamptz := clock_timestamp();
  v_request_count integer;
begin
  if request_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid rate-limit key';
  end if;

  delete from public.contact_rate_limits
  where window_started_at < v_now - interval '1 day';

  insert into public.contact_rate_limits as limits (request_hash, window_started_at, request_count)
  values ($1, v_now, 1)
  on conflict (request_hash) do update set
    window_started_at = case
      when limits.window_started_at < v_now - interval '15 minutes'
        then v_now
      else limits.window_started_at
    end,
    request_count = case
      when limits.window_started_at < v_now - interval '15 minutes'
        then 1
      else limits.request_count + 1
    end
  returning limits.request_count into v_request_count;

  return v_request_count <= 5;
end;
$$;

revoke execute on function public.allow_contact_submission(text) from public, anon, authenticated;
grant execute on function public.allow_contact_submission(text) to service_role;
