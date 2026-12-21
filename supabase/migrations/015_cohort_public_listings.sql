-- Public website listing details. Existing cohorts remain unpublished until edited.
alter table public.cohorts
  add column if not exists listing_status text not null default 'draft'
    check (listing_status in ('draft', 'open', 'soon', 'full', 'coming', 'completed')),
  add column if not exists listing_program text,
  add column if not exists listing_description text,
  add column if not exists delivery_format text,
  add column if not exists listing_application_url text,
  add column if not exists listing_duration text,
  add column if not exists listing_date_tba boolean not null default false;
