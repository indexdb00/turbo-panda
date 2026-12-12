-- Turbo Panda: base operacional inicial
create table if not exists public.provider_integrations (
 id uuid primary key default gen_random_uuid(),
 provider text not null unique check (provider in ('hetzner','contabo','ovh','hosting','registrar','n8n','asaas','stripe','twilio')),
 credentials_encrypted text not null,
 is_enabled boolean not null default false,
 updated_at timestamptz not null default now()
);
alter table public.provider_integrations enable row level security;
-- Sem políticas para usuários finais. A aplicação acessa esta tabela apenas no servidor com service role.

create table if not exists public.support_tickets (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 subject text not null,
 category text not null default 'Outro',
 message text not null,
 status text not null default 'open' check(status in ('open','pending','closed')),
 protocol text generated always as ('TP-' || upper(substr(replace(id::text,'-',''),1,10))) stored,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.support_tickets enable row level security;
create policy "customers_read_own_tickets" on public.support_tickets for select to authenticated using (auth.uid() = user_id);
create policy "customers_create_own_tickets" on public.support_tickets for insert to authenticated with check (auth.uid() = user_id);

create table if not exists public.service_catalog (
 id uuid primary key default gen_random_uuid(),
 slug text not null unique,
 name text not null,
 description text not null default '',
 is_active boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.service_catalog enable row level security;
create policy "public_read_active_catalog" on public.service_catalog for select using (is_active = true);

create table if not exists public.service_plans (
 id uuid primary key default gen_random_uuid(),
 service_id uuid references public.service_catalog(id) on delete cascade,
 name text not null,
 description text not null default '',
 price_cents integer not null check(price_cents >= 0),
 cost_cents integer not null default 0 check(cost_cents >= 0),
 billing_period text not null default 'monthly',
 is_active boolean not null default false,
 created_at timestamptz not null default now()
);
alter table public.service_plans enable row level security;
create policy "public_read_active_plans" on public.service_plans for select using (is_active = true);

create table if not exists public.referrals (
 id uuid primary key default gen_random_uuid(),
 referrer_id uuid not null references auth.users(id) on delete cascade,
 referred_user_id uuid references auth.users(id) on delete set null,
 referral_code text not null unique,
 status text not null default 'pending',
 reward_cents integer not null default 0,
 created_at timestamptz not null default now()
);
alter table public.referrals enable row level security;
create policy "users_read_own_referrals" on public.referrals for select to authenticated using (auth.uid() = referrer_id);

create table if not exists public.affiliate_applications (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 notes text not null default '',
 status text not null default 'pending',
 created_at timestamptz not null default now()
);
alter table public.affiliate_applications enable row level security;
create policy "users_read_own_affiliate_application" on public.affiliate_applications for select to authenticated using (auth.uid() = user_id);
create policy "users_create_own_affiliate_application" on public.affiliate_applications for insert to authenticated with check (auth.uid() = user_id);

create table if not exists public.admin_audit_logs (
 id uuid primary key default gen_random_uuid(),
 actor_id uuid references auth.users(id) on delete set null,
 action text not null,
 resource text not null,
 details jsonb not null default '{}'::jsonb,
 created_at timestamptz not null default now()
);
alter table public.admin_audit_logs enable row level security;
-- Escrita e leitura administrativa exclusivamente via endpoints protegidos no servidor.

insert into public.service_catalog (slug,name,description,is_active) values
 ('hosting','Hospedagem web','Hospedagem de sites e aplicações',true),
 ('vps','Servidores VPS','Servidores virtuais com recursos dedicados',true),
 ('domains','Domínios','Registro e gerenciamento de domínios',true),
 ('automations','n8n & Automações','Instâncias e fluxos de automação',true)
on conflict (slug) do update set name=excluded.name, description=excluded.description;
