-- Allow AVIF uploads as gallery originals.
-- Run once in the Supabase SQL Editor. Does not touch any existing photo or file.
--
-- Only the originals bucket changes: previews are always made by the dashboard
-- as WebP (see app/lib/media-upload.ts), so gallery-previews never sees AVIF.
begin;

-- 1. The photos table. Its mime_type check was declared inline, so Postgres
--    named it automatically. Find it by what it checks instead of guessing
--    the name, drop it, and re-add it with a name and AVIF included.
do $$
declare
  constraint_name text;
begin
  for constraint_name in
    select conname from pg_constraint
    where conrelid = 'public.photos'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) like '%mime_type%'
  loop
    execute format('alter table public.photos drop constraint %I', constraint_name);
  end loop;
end $$;

alter table public.photos
  add constraint photos_mime_type_check
  check (mime_type in ('image/jpeg', 'image/png', 'image/webp', 'image/avif'));

-- 2. The originals bucket. Without this, Supabase Storage refuses the file
--    before the database is ever asked.
update storage.buckets
set allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
where id = 'gallery-originals';

commit;

-- Show the result: gallery-originals should list image/avif.
select id as bucket, allowed_mime_types
from storage.buckets
where id in ('gallery-originals', 'gallery-previews')
order by id;
