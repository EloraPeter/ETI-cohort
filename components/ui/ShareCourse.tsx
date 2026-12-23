"use client";

import { useState } from "react";

export function ShareCourse({ id }: { id: string }) {
  const [message, setMessage] = useState("");
  const url = "https://cohort.eloratechinstitute.com/courses/" + encodeURIComponent(id);
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Link copied.");
    } catch {
      setMessage("Select and copy the course link below.");
    }
  }
  return <div className="mt-5">
    <button type="button" onClick={copy} className="inline-flex min-h-11 items-center rounded-lg border border-white/20 px-4 text-sm text-white">Copy course link</button>
    {message && <p role="status" className="mt-2 text-sm text-mist">{message}</p>}
    {message && <input aria-label="Course link" readOnly value={url} onFocus={e => e.target.select()} className="mt-2 w-full rounded-lg border border-white/20 bg-ink-900 p-2 text-sm text-white" />}
  </div>;
}
