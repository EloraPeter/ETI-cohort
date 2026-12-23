# Public cohort listings release

## Release order

1. Review and apply `supabase/migrations/015_cohort_public_listings.sql` and `supabase/migrations/016_curriculum_catalogue.sql` to the shared Supabase project, in that order.
2. Deploy ETI Cohort with the public listing controls, curriculum catalogue fields and public listing endpoints.
3. In Admin → Curriculum, publish each public course and fill in its category, description, level, duration, format and tags. Save the course details and classes.
4. In Admin → Cohorts, assign the curriculum to each cohort, enter the public write-up, format, dates, fees and listing status, then save. Existing cohorts start as drafts. Publish only the intended listings.
5. Deploy ETI Certificates with its updated verification and certificate download pages.
6. Deploy the main ETI website with the dynamic cohort/course connections and verification rewrite.
7. Check the main website’s course search and filters, each View Course and View Cohort link, the correct application destination, and certificate verification on a phone.

## Notes

- Listing status controls public visibility. Applications are offered when the listing is open and cohort registration is open.
- Leave the external application link blank for ETI registration. A free class can use its existing Google Form.
- The public cohort detail page shows the assigned curriculum’s class titles and outcomes. Edits appear on subsequent page loads.
- The main website's published course cards and cohort cards read from ETI Cohort. Unpublished curricula and draft cohorts stay hidden from visitors.
- No existing cohort is published automatically. Set the date-to-TBA option when the public date is unconfirmed.
- If the public listing service is unavailable, the main site displays a temporary-unavailability message.
- If a release needs to be reversed, restore the previous application deployments first. The new columns are additive and can remain until a separately reviewed cleanup.
