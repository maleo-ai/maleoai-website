-- Leads from the website form. Run in the Supabase SQL Editor.
-- Only the server (service_role, which bypasses RLS) may read or write leads:
-- the anon key is public, so a policy here would expose people's contact data.

create table if not exists public.leads (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    email text not null,
    whatsapp text default '',
    company text not null,
    role text not null,
    company_size text not null,
    pain_point text not null,
    message text default '',
    source text default 'unknown',
    form_type text not null,
    submitted_at timestamptz default now(),
    page_url text,
    referrer text,
    status text not null default 'new',
    created_at timestamptz not null default now()
);

-- Added on 17 December 2026, for tables created before then.
alter table public.leads add column if not exists whatsapp text default '';

-- Added on 27 December 2026 for the project inquiry form. Run before that form goes live.
-- The old form's answers stay for old leads; new leads leave them empty.
alter table public.leads
    add column if not exists interest text,
    add column if not exists timeline text,
    add column if not exists priority text,
    add column if not exists preferred_contact text not null default 'email',
    add column if not exists phone_consent boolean not null default false,
    add column if not exists marketing_opt_in boolean not null default false,
    alter column role drop not null,
    alter column company_size drop not null,
    alter column pain_point drop not null;

create index if not exists idx_leads_created_at on public.leads (created_at desc);

alter table public.leads enable row level security;
revoke all on table public.leads from anon, authenticated;
grant select, insert, update, delete on table public.leads to service_role;
