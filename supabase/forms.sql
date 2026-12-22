alter table initiatives add column if not exists photos jsonb not null default '[]';

create table form_responses (
  id uuid primary key default gen_random_uuid(),
  form text not null check (form in ('volunteer', 'partner')),
  answers jsonb not null check (pg_column_size(answers) < 50000),
  created_at timestamptz not null default now()
);
alter table form_responses enable row level security;
create policy "anyone can send" on form_responses for insert with check (true);
create policy "admin reads" on form_responses for select using (is_admin());
create policy "admin deletes" on form_responses for delete using (is_admin());
grant insert on public.form_responses to anon, authenticated;
grant select, delete on public.form_responses to authenticated;
