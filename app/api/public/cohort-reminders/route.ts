import { NextResponse } from "next/server";
import { getPublicListings } from "@/lib/cohorts/publicListings";
import { remindersConfigured, subscribeToCohort } from "@/lib/email/cohortReminders";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const id = typeof body?.cohortId === "string" ? body.cohortId : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || body?.consent !== true) {
    return NextResponse.json({ error: "Enter your email and agree to the reminder." }, { status: 400 });
  }
  try {
    const cohort = (await getPublicListings()).find(item => item.id === id);
    if (!cohort || cohort.status === "completed" || cohort.status === "open" || !remindersConfigured(id)) {
      return NextResponse.json({ error: "Reminders are unavailable for this cohort." }, { status: 400 });
    }
    await subscribeToCohort(id, email);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not save your reminder. Please try again." }, { status: 503 });
  }
}
