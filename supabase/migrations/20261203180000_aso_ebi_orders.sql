-- Aso-ebi orders, saved on the site instead of sent over WhatsApp.
-- Same rules as RSVPs: anyone may place one, only the couple can read them.

begin;

create table public.aso_ebi_orders (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.sites on delete cascade,
  -- Copied, not linked, so an old order still shows what was promised and at what price
  -- after the couple edits or removes the group.
  group_name text not null check (char_length(group_name) between 1 and 100),
  details text not null check (char_length(details) between 1 and 300),
  name text not null check (char_length(btrim(name)) between 1 and 100),
  -- Digits with the country code (2348031234567), ready for a wa.me link.
  phone text not null check (phone ~ '^[1-9][0-9]{9,14}$'),
  quantity int not null check (quantity between 1 and 20),
  created_at timestamptz not null default now()
);
create index on public.aso_ebi_orders (site_id, created_at desc);

alter table public.aso_ebi_orders enable row level security;
revoke all on public.aso_ebi_orders from anon, authenticated;

grant insert (site_id, group_name, details, name, phone, quantity)
  on public.aso_ebi_orders to anon, authenticated;
grant select, delete on public.aso_ebi_orders to authenticated;

create policy "Anyone can order on a published site" on public.aso_ebi_orders
  for insert to anon, authenticated
  with check (private.is_published(site_id));

create policy "Members read their orders" on public.aso_ebi_orders
  for select to authenticated using (site_id in (select private.my_site_ids()));

create policy "Members delete their orders" on public.aso_ebi_orders
  for delete to authenticated using (site_id in (select private.my_site_ids()));

commit;
