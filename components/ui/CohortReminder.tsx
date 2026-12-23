"use client";

import { useState } from "react";

export function CohortReminder({ cohortId }: { cohortId: string }) {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/public/cohort-reminders", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cohortId, email, consent }),
      });
      const body = await response.json();
      if (!response.ok) { setMessage(body.error || "Could not save your reminder."); return; }
      setMessage("You're on the reminder list for this cohort.");
      setEmail("");
      setConsent(false);
    } catch { setMessage("Could not save your reminder. Please try again."); }
    finally { setBusy(false); }
  }
  return <form onSubmit={submit} className="glass-panel mt-6 max-w-xl space-y-3 p-5">
    <h2 className="text-xl font-semibold">Get an opening reminder</h2>
    <label className="block text-sm">Email address
      <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block min-h-11 w-full rounded-lg bg-white px-3 text-ink-900" />
    </label>
    <label className="flex items-start gap-2 text-sm text-mist">
      <input type="checkbox" required checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-1" />
      Email me when registration opens for this cohort.
    </label>
    <button disabled={busy} className="btn-primary min-h-11 disabled:opacity-60">{busy ? "Saving…" : "Request reminder"}</button>
    {message && <p role="status" className="text-sm text-mist">{message}</p>}
  </form>;
}
