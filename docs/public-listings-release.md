# Public cohort listings release

## Release order

1. Review `supabase/migrations/015_cohort_public_listings.sql` and approve it before applying it to the shared Supabase project.
2. Deploy ETI Cohort with the new admin controls and public listing endpoint.
3. In Admin → Curriculum, create or update the teaching plan and its classes. In Admin → Cohorts, assign the curriculum to the cohort.
4. Expand the cohort, enter its public write-up, programme, format and listing status, then save. Existing cohorts start as drafts. Publish the intended listings before directing visitors to the new pages.
5. Deploy ETI Certificates with its updated verification pages.
6. Deploy the main ETI website with the cohort connection and verification rewrite.
7. Check the main website’s Courses section, each View Cohort link, the correct application destination, and the verification page on a phone.

## Notes

- Listing status controls public visibility. Applications are offered when the listing is open and cohort registration is open.
- Leave the external application link blank for ETI registration. A free class can use its existing Google Form.
- The public cohort detail page shows the assigned curriculum’s class titles and outcomes. Edits appear on subsequent page loads.
- No existing cohort is published automatically. Set the date-to-TBA option when the public date is unconfirmed.
- If the public listing service is unavailable, the main site displays a temporary-unavailability message.
- If a release needs to be reversed, restore the previous application deployments first. The new columns are additive and can remain until a separately reviewed cleanup.
