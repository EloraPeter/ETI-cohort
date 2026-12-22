# Catalogue and mobile work in progress

Local edits are saved. No migration or deployment has been run.

## Completed locally

- Draft migration 016 for editable course category, level and publication status.
- Curriculum admin catalogue editor and update endpoint.
- Public course data endpoint, course detail page and searchable cohort catalogue component.
- Main website course cards now load from the public endpoint. They have a search field and category filter.
- Mobile navigation has been added to the cohort public header. Certificate claim screens use the ETI public shell.

## Resume

1. Run final type checks, available tests and production builds. Resolve any failures.
2. Review migrations 015 and 016 and the release sequence. Both require Elora's approval before production execution.
3. Publish the intended course curricula and cohorts through admin after the migrations are applied.
4. Confirm live mobile layouts and certificate code/QR lookup after deployment.

## Mobile review notes

- Public main-site navigation and cohort cards collapse to a single column on phones.
- Cohort header provides a touch-friendly menu, and course forms use stacked layouts at narrow widths.
- Certificate verification search has a full-width input and button on phones. Claim pages also use larger, left-aligned content.
- A physical phone check is still needed for real-world text wrapping, QR scanning and browser keyboard behavior.

## Product ideas to consider

- Course cards with thumbnail, level, duration, delivery format and next available cohort.
- Course detail pages with outcomes, class outline, instructor, prerequisites and FAQs.
- Waitlist and notification signup for cohorts that are full or coming soon.
- Learner dashboard for course progress, saved courses and issued certificates.
- Shareable certificate profiles and a certificate search result link.
- Accessible contrast and keyboard testing, plus analytics for course searches and application starts.
