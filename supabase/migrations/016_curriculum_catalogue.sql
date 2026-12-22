-- Catalogue metadata is opt-in. Existing teaching plans remain unpublished.
alter table public.curricula
  add column if not exists catalogue_category text,
  add column if not exists catalogue_duration text,
  add column if not exists catalogue_format text,
  add column if not exists catalogue_tags text[] not null default '{}',
  add column if not exists catalogue_level text
    check (catalogue_level in ('Beginner', 'Intermediate', 'Advanced', 'All levels')),
  add column if not exists catalogue_published boolean not null default false;
