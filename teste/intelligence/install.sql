-- ALURA Intelligence: módulo independente, sem alterar o CRM comercial.
-- Executar no SQL Editor do projeto ALURA. Usar a conta comercial como dona do plano.
begin;
create table if not exists public.marketing_plans (
 owner_id uuid primary key references auth.users(id) on delete cascade,
 payload jsonb not null check (jsonb_typeof(payload)='object' and octet_length(payload::text)<5000000),
 updated_at timestamptz not null default now()
);
alter table public.marketing_plans enable row level security;
revoke all on public.marketing_plans from anon, public;
grant usage on schema public to authenticated;
grant select, insert, update on public.marketing_plans to authenticated;
drop policy if exists marketing_owner_select on public.marketing_plans;
create policy marketing_owner_select on public.marketing_plans for select to authenticated using (owner_id=(select auth.uid()));
drop policy if exists marketing_owner_insert on public.marketing_plans;
create policy marketing_owner_insert on public.marketing_plans for insert to authenticated with check (owner_id=(select auth.uid()));
drop policy if exists marketing_owner_update on public.marketing_plans;
create policy marketing_owner_update on public.marketing_plans for update to authenticated using (owner_id=(select auth.uid())) with check (owner_id=(select auth.uid()));
commit;
