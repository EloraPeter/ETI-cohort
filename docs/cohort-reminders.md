# Cohort opening reminders

Create a separate Resend segment for each cohort that accepts reminder requests.
Set `RESEND_COHORT_SEGMENTS` in the cohort deployment to a JSON object mapping
the cohort ID to its segment ID, for example
`{"cohort-uuid":"segment-uuid"}`. The existing Resend API key must support
contacts, segments and broadcasts. Set `RESEND_FROM_EMAIL` to the desired
verified sender.

The public cohort page shows the reminder form for configured, published cohorts
that have yet to open. Visitors opt in to that cohort's segment. When an admin
changes the cohort to open for registration, the app requests a Resend broadcast
for that segment. Resend handles unsubscribe links in the broadcast.

Opening a cohort again after closing it sends another broadcast. Check the
segment and broadcast history in Resend before reopening. If sending fails, the
admin save message reports the failure. Send the segment broadcast from Resend
after checking its history.

Check your Resend contact and sending allowances before opening registration.
Broadcast delivery depends on the account's current plan and provider settings.
