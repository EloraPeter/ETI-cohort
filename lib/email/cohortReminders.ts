import "server-only";

// Each cohort uses its own Resend segment. Configure the mapping in the
// deployment environment after creating the segments in Resend.
function segmentFor(cohortId: string): string | null {
  try {
    const mapping = JSON.parse(process.env.RESEND_COHORT_SEGMENTS || "{}") as Record<string, string>;
    return mapping[cohortId] || null;
  } catch { return null; }
}

async function resend(path: string, body?: object, method = "POST") {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("Reminder service is not configured.");
  return fetch("https://api.resend.com" + path, {
    method, headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
    ...(body ? { body: JSON.stringify(body) } : {}), cache: "no-store",
  });
}

export function remindersConfigured(cohortId: string) {
  return Boolean(process.env.RESEND_API_KEY && segmentFor(cohortId));
}

export async function subscribeToCohort(cohortId: string, email: string) {
  const segment = segmentFor(cohortId);
  if (!segment) throw new Error("Reminders are unavailable for this cohort.");
  const existing = await resend("/contacts/" + encodeURIComponent(email), undefined, "GET");
  if (existing.status === 404) {
    const created = await resend("/contacts", { email });
    if (!created.ok && created.status !== 409) throw new Error("Could not save the reminder.");
  } else if (!existing.ok) {
    throw new Error("Could not save the reminder.");
  }
  const added = await resend("/contacts/" + encodeURIComponent(email) + "/segments/" + encodeURIComponent(segment));
  if (!added.ok) throw new Error("Could not save the reminder.");
}

export async function announceCohortOpening(cohortId: string, name: string) {
  const segmentId = segmentFor(cohortId);
  if (!segmentId) throw new Error("Reminder segment is not configured.");
  const url = "https://cohort.eloratechinstitute.com/cohorts/" + encodeURIComponent(cohortId);
  const response = await resend("/broadcasts", {
    segment_id: segmentId,
    from: process.env.RESEND_FROM_EMAIL || "Elora Tech Institute <onboarding@eloratechinstitute.com>",
    subject: "ETI registration is open: " + name,
    html: `<p>Registration is now open for your requested ETI cohort.</p><p><a href="${url}">View cohort and apply</a></p><p><a href="{{{RESEND_UNSUBSCRIBE_URL}}}">Unsubscribe</a></p>`,
    send: true,
  });
  if (!response.ok) throw new Error("The reminder broadcast could not be sent.");
}
