create table if not exists playbook_leads (
  id serial primary key,
  name text not null,
  email text not null,
  company text not null,
  store_count integer not null,
  created_at timestamptz not null default now()
);

create table if not exists walkthrough_leads (
  id serial primary key,
  name text not null,
  email text not null,
  phone text not null,
  company text not null,
  store_count integer not null,
  primary_interest text not null,
  preferred_timeframe text not null,
  created_at timestamptz not null default now()
);

create table if not exists app_kv (
  key text primary key,
  value text not null
);

create index if not exists playbook_leads_created_at_idx on playbook_leads (created_at desc);
create index if not exists walkthrough_leads_created_at_idx on walkthrough_leads (created_at desc);
