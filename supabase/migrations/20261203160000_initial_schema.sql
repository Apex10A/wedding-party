-- Wedding invitation sites: tables, access rules and the function guests read through.
--
-- Who can do what:
--   Guest (anon)      open one published site by its slug; add an RSVP or song request
--   Couple (signed in) read the guests, RSVPs and songs of their own site, nothing else
--   You                everything, in the Supabase dashboard
--
-- Two locks protect every table. GRANT says which actions a role may attempt at all.
-- RLS policies then say which rows. A table with neither is closed to the API.

begin;

-- Start closed, whatever "grant API access automatically" was set to.
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke execute on functions from anon, authenticated;
-- Postgres lets everyone run new functions, and that can only be turned off for all schemas.
alter default privileges revoke execute on functions from public;

-- Helper functions live here because the API only exposes the public schema.
create schema private;
grant usage on schema private to anon, authenticated;

------------------------------------------------------------------------------
-- Tables
------------------------------------------------------------------------------

create table public.sites (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  couple_names text not null,
  theme jsonb not null,
  features jsonb not null,
  -- Everything that is only ever shown, never searched: photos, film, oriki, gifts,
  -- playlist. One column, so a new section needs no database change. The app checks
  -- its shape with Zod (lib/site-schema.ts).
  content jsonb not null default '{}',
  rsvp_whatsapp text check (rsvp_whatsapp ~ '^[1-9][0-9]{9,14}$'),
  is_demo boolean not null default false,
  -- False hides the site and closes its forms.
  published boolean not null default false,
  created_at timestamptz not null default now()
);

-- Who may see a site's private lists. A table, not one owner column, because a couple
-- is two people and often has a planner.
create table public.site_members (
  site_id uuid not null references public.sites on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  primary key (site_id, user_id)
);
create index on public.site_members (user_id);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.sites on delete cascade,
  kind text not null check (kind in ('introduction', 'traditional', 'white')),
  title text not null,
  local_title jsonb, -- {"lang": "yo", "text": "Ìgbéyàwó"}
  starts_at timestamptz not null,
  venue text not null,
  city text not null,
  map_url text not null check (map_url like 'https://%'),
  dress_code text not null,
  note text,
  sort int not null default 0,
  unique (site_id, kind)
);

create table public.aso_ebi_groups (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.sites on delete cascade,
  name text not null,
  colour_name text not null,
  stripe_1 text not null check (stripe_1 ~* '^#[0-9a-f]{6}$'),
  stripe_2 text not null check (stripe_2 ~* '^#[0-9a-f]{6}$'),
  fabric_note text not null,
  photo jsonb,
  vendor_name text not null,
  vendor_whatsapp text check (vendor_whatsapp ~ '^[1-9][0-9]{9,14}$'),
  sort int not null default 0
);
create index on public.aso_ebi_groups (site_id);

-- The couple's guest list. Personal links (step 6) use the token.
create table public.guests (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.sites on delete cascade,
  group_id uuid references public.aso_ebi_groups on delete set null,
  name text not null,
  -- 122 random bits: nobody can guess another guest's link.
  token uuid not null unique default gen_random_uuid(),
  rsvp_status text not null default 'pending' check (rsvp_status in ('pending', 'yes', 'no')),
  party_size int not null default 1 check (party_size between 1 and 10),
  created_at timestamptz not null default now()
);
create index on public.guests (site_id);
create index on public.guests (group_id);

-- Anyone with the link can add rows to the next two tables, so every column has a limit.
create table public.rsvps (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.sites on delete cascade,
  guest_id uuid references public.guests on delete set null,
  name text not null check (char_length(btrim(name)) between 1 and 100),
  attending boolean not null,
  party_size int not null,
  message text check (char_length(message) <= 500),
  created_at timestamptz not null default now(),
  check (case when attending then party_size between 1 and 10 else party_size = 0 end)
);
create index on public.rsvps (site_id, created_at desc);
create index on public.rsvps (guest_id);

create table public.song_requests (
  id uuid primary key default gen_random_uuid(),
  site_id uuid not null references public.sites on delete cascade,
  guest_name text check (char_length(guest_name) <= 100),
  song text not null check (char_length(btrim(song)) between 1 and 120),
  artist text check (char_length(artist) <= 120),
  created_at timestamptz not null default now()
);
create index on public.song_requests (site_id, created_at desc);

------------------------------------------------------------------------------
-- Helpers for the policies
-- "security definer" runs them with the owner's rights, so they can look at tables the
-- caller cannot. The empty search_path stops anyone swapping in a fake table.
------------------------------------------------------------------------------

create function private.is_published(check_site_id uuid) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.sites where id = check_site_id and published);
$$;

create function private.my_site_ids() returns setof uuid
language sql stable security definer set search_path = ''
as $$
  select site_id from public.site_members where user_id = (select auth.uid());
$$;

revoke execute on all functions in schema private from public;
grant execute on function private.is_published(uuid) to anon, authenticated;
grant execute on function private.my_site_ids() to authenticated;

------------------------------------------------------------------------------
-- Row Level Security
------------------------------------------------------------------------------

alter table public.sites enable row level security;
alter table public.site_members enable row level security;
alter table public.events enable row level security;
alter table public.aso_ebi_groups enable row level security;
alter table public.guests enable row level security;
alter table public.rsvps enable row level security;
alter table public.song_requests enable row level security;

revoke all on all tables in schema public from anon, authenticated;

-- Guests may add, never read. Listing the columns means nobody can fake the date or
-- attach their reply to someone else on the guest list.
grant insert (site_id, name, attending, party_size, message) on public.rsvps to anon, authenticated;
grant insert (site_id, guest_name, song, artist) on public.song_requests to anon, authenticated;

create policy "Anyone can reply to a published site" on public.rsvps
  for insert to anon, authenticated
  with check (private.is_published(site_id));

create policy "Anyone can request a song on a published site" on public.song_requests
  for insert to anon, authenticated
  with check (private.is_published(site_id));

-- The couple may read their own lists, and delete spam or double replies.
grant select on public.sites, public.guests to authenticated;
grant select, delete on public.rsvps, public.song_requests to authenticated;

create policy "Members read their site" on public.sites
  for select to authenticated using (id in (select private.my_site_ids()));

create policy "Members read their guest list" on public.guests
  for select to authenticated using (site_id in (select private.my_site_ids()));

create policy "Members read their RSVPs" on public.rsvps
  for select to authenticated using (site_id in (select private.my_site_ids()));

create policy "Members delete their RSVPs" on public.rsvps
  for delete to authenticated using (site_id in (select private.my_site_ids()));

create policy "Members read their song requests" on public.song_requests
  for select to authenticated using (site_id in (select private.my_site_ids()));

create policy "Members delete their song requests" on public.song_requests
  for delete to authenticated using (site_id in (select private.my_site_ids()));

-- site_members, events and aso_ebi_groups have no grants or policies on purpose:
-- the API reaches them only through the functions in this file.

------------------------------------------------------------------------------
-- The public page
-- Guests get one site by its slug. They cannot list the table, or anyone could download
-- every couple's addresses and bank details. The keys match lib/site-schema.ts.
------------------------------------------------------------------------------

create function public.get_site(site_slug text) returns jsonb
language sql stable security definer set search_path = ''
as $$
  select s.content || jsonb_build_object(
    'id', s.id,
    'slug', s.slug,
    'isDemo', s.is_demo,
    'coupleNames', s.couple_names,
    'theme', s.theme,
    'features', s.features,
    'rsvpWhatsapp', s.rsvp_whatsapp,
    'events', (
      select coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
        'kind', e.kind,
        'title', e.title,
        'localTitle', e.local_title,
        'startsAt', e.starts_at,
        'venue', e.venue,
        'city', e.city,
        'mapUrl', e.map_url,
        'dressCode', e.dress_code,
        'note', e.note,
        'sort', e.sort
      )) order by e.sort), '[]')
      from public.events e where e.site_id = s.id
    ),
    'asoEbiGroups', (
      select coalesce(jsonb_agg(jsonb_strip_nulls(jsonb_build_object(
        'name', g.name,
        'colourName', g.colour_name,
        'stripes', jsonb_build_array(g.stripe_1, g.stripe_2),
        'fabricNote', g.fabric_note,
        'photo', g.photo,
        'vendorName', g.vendor_name
      )) || jsonb_build_object('vendorWhatsapp', g.vendor_whatsapp) order by g.sort), '[]')
      from public.aso_ebi_groups g where g.site_id = s.id
    )
  )
  from public.sites s
  where s.slug = site_slug and s.published;
$$;

revoke execute on function public.get_site(text) from public;
grant execute on function public.get_site(text) to anon, authenticated;

commit;
