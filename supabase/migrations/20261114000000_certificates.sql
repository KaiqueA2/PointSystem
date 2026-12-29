alter table public.certificates
  add column if not exists certificate_code text,
  add column if not exists status text not null default 'issued' check (status in ('issued', 'revoked')),
  add column if not exists completed_at timestamptz;

create unique index if not exists certificates_code_uidx on public.certificates(certificate_code) where certificate_code is not null;

insert into storage.buckets (id, name, public)
values ('certificates', 'certificates', false)
on conflict (id) do nothing;

create or replace function public.validate_certificate(target_code text)
returns table (certificate_code text, course_title text, completed_at timestamptz, status text)
language sql stable security definer set search_path = public
as $$
  select c.certificate_code, co.title, c.completed_at, c.status
  from public.certificates c
  join public.courses co on co.id = c.course_id
  where c.certificate_code = target_code;
$$;

revoke all on function public.validate_certificate(text) from public;
grant execute on function public.validate_certificate(text) to anon, authenticated;

create policy certificates_storage_select_self_or_professor on storage.objects
for select to authenticated
using (bucket_id = 'certificates' and (owner_id = auth.uid() or public.is_professor()));
