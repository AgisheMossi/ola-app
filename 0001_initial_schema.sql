-- Ola — schéma initial proposé, à tester dans un projet de développement.
-- Ne pas exécuter directement en production sans revue et tests RLS.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create table if not exists public.preferences (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  app_locale text not null default 'fr',
  learning_language text not null default 'es',
  theme_mode text not null default 'system' check (theme_mode in ('system','light','dark')),
  color_palette text not null default 'duet',
  daily_goal_minutes integer not null default 10 check (daily_goal_minutes between 1 and 240),
  updated_at timestamptz not null default now()
);

create table if not exists public.learning_languages (
  code text primary key,
  name text not null,
  is_active boolean not null default false
);

create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  language_code text not null references public.learning_languages(code),
  level text not null check (level in ('A1','A2','B1','B2','C1','C2')),
  title text not null,
  description text,
  version integer not null default 1,
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.units (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  sort_order integer not null,
  unique(course_id, sort_order)
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  unit_id uuid not null references public.units(id) on delete cascade,
  lesson_type text not null check (lesson_type in ('vocabulary','flashcards','quiz','dialogue','dictation','ordering','listening','pronunciation','grammar')),
  title text not null,
  content jsonb not null default '{}'::jsonb,
  sort_order integer not null,
  published boolean not null default false,
  unique(unit_id, sort_order)
);

create table if not exists public.words (
  id uuid primary key default gen_random_uuid(),
  language_code text not null references public.learning_languages(code),
  term text not null,
  translation_fr text not null,
  pronunciation text,
  audio_url text,
  metadata jsonb not null default '{}'::jsonb,
  unique(language_code, term)
);

create table if not exists public.user_word_progress (
  user_id uuid not null references public.profiles(id) on delete cascade,
  word_id uuid not null references public.words(id) on delete cascade,
  mastery_level smallint not null default 0 check (mastery_level between 0 and 5),
  next_review_at timestamptz,
  last_reviewed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key(user_id, word_id)
);

create table if not exists public.favorites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  word_id uuid not null references public.words(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_id, word_id)
);

create table if not exists public.activity_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  client_event_id uuid not null,
  event_type text not null,
  word_id uuid references public.words(id) on delete set null,
  lesson_id uuid references public.lessons(id) on delete set null,
  xp_delta integer not null default 0,
  payload jsonb not null default '{}'::jsonb,
  occurred_at_client timestamptz,
  received_at timestamptz not null default now(),
  unique(user_id, client_event_id)
);

create table if not exists public.consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  consent_type text not null,
  granted boolean not null,
  policy_version text not null,
  collected_at timestamptz not null default now(),
  source text not null default 'app'
);

create table if not exists public.devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  installation_id uuid not null,
  platform text not null check (platform in ('android','ios','web')),
  last_sync_at timestamptz,
  created_at timestamptz not null default now(),
  unique(user_id, installation_id)
);

create index if not exists idx_progress_due on public.user_word_progress(user_id, next_review_at);
create index if not exists idx_events_user_received on public.activity_events(user_id, received_at desc);
create index if not exists idx_lessons_unit_order on public.lessons(unit_id, sort_order);

alter table public.profiles enable row level security;
alter table public.preferences enable row level security;
alter table public.learning_languages enable row level security;
alter table public.courses enable row level security;
alter table public.units enable row level security;
alter table public.lessons enable row level security;
alter table public.words enable row level security;
alter table public.user_word_progress enable row level security;
alter table public.favorites enable row level security;
alter table public.activity_events enable row level security;
alter table public.consents enable row level security;
alter table public.devices enable row level security;

-- Données publiques de catalogue : lecture uniquement.
create policy "active languages readable" on public.learning_languages
  for select using (is_active = true);
create policy "published courses readable" on public.courses
  for select using (published = true);
create policy "units of published courses readable" on public.units
  for select using (exists (select 1 from public.courses c where c.id = course_id and c.published = true));
create policy "published lessons readable" on public.lessons
  for select using (published = true and exists (
    select 1 from public.units u join public.courses c on c.id = u.course_id
    where u.id = unit_id and c.published = true
  ));
create policy "words readable" on public.words
  for select using (true);

-- Données privées : chaque utilisateur ne voit et ne modifie que les siennes.
create policy "own profile select" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "own preferences all" on public.preferences for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own progress all" on public.user_word_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own favorites all" on public.favorites for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own events select" on public.activity_events for select using (auth.uid() = user_id);
create policy "own events insert" on public.activity_events for insert with check (auth.uid() = user_id);
create policy "own consents select" on public.consents for select using (auth.uid() = user_id);
create policy "own consents insert" on public.consents for insert with check (auth.uid() = user_id);
create policy "own devices all" on public.devices for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Profil créé automatiquement à l'inscription.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', ''));
  insert into public.preferences (user_id) values (new.id);
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Les opérations XP sensibles, suppression de compte, parentalité et synchronisation
-- devront être exposées par des fonctions serveur dédiées après revue de sécurité.
