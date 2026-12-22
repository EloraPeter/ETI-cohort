"use client";

import { useState } from "react";
import { Field, inputClass } from "@/components/ui/Field";
import type { Curriculum } from "@/lib/supabase/types";

export function CatalogueEditor({ curriculum, authedFetch, onSaved }: {
  curriculum: Curriculum;
  authedFetch: (url: string, init?: RequestInit) => Promise<Response>;
  onSaved: () => Promise<void>;
}) {
  const [form, setForm] = useState({
    name: curriculum.name, description: curriculum.description || "",
    catalogue_category: curriculum.catalogue_category || "",
    catalogue_level: curriculum.catalogue_level || "",
    catalogue_duration: curriculum.catalogue_duration || "",
    catalogue_format: curriculum.catalogue_format || "",
    catalogue_tags: (curriculum.catalogue_tags || []).join(", "),
    catalogue_published: curriculum.catalogue_published ?? false,
  });
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  async function save(event: React.FormEvent) {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const response = await authedFetch(`/api/admin/curricula/${curriculum.id}`, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, description: form.description || null,
          catalogue_category: form.catalogue_category || null, catalogue_level: form.catalogue_level || null,
          catalogue_duration: form.catalogue_duration || null, catalogue_format: form.catalogue_format || null,
          catalogue_tags: form.catalogue_tags.split(",").map((tag) => tag.trim()).filter(Boolean) }),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) { setMessage(body?.error || "Could not save catalogue details."); return; }
      setMessage("Catalogue details saved.");
      await onSaved();
    } catch { setMessage("Could not save catalogue details."); }
    finally { setSaving(false); }
  }
  return <details className="mt-5 rounded-xl border border-ink-900/10 bg-white p-4 text-ink-900">
    <summary className="cursor-pointer font-semibold">Public catalogue details</summary>
    <form onSubmit={save} className="mt-4 space-y-4">
      <Field label="Course name" htmlFor="catalogue-name"><input id="catalogue-name" required className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></Field>
      <Field label="Public description" htmlFor="catalogue-description"><textarea id="catalogue-description" rows={3} maxLength={1200} className={inputClass} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Category" htmlFor="catalogue-category"><input id="catalogue-category" maxLength={80} className={inputClass} value={form.catalogue_category} placeholder="e.g. Artificial Intelligence" onChange={(e) => setForm({ ...form, catalogue_category: e.target.value })} /></Field>
        <Field label="Level" htmlFor="catalogue-level"><select id="catalogue-level" className={inputClass} value={form.catalogue_level} onChange={(e) => setForm({ ...form, catalogue_level: e.target.value as typeof form.catalogue_level })}>
          <option value="">Not specified</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option><option>All levels</option>
        </select></Field>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Typical duration" htmlFor="catalogue-duration"><input id="catalogue-duration" className={inputClass} maxLength={80} value={form.catalogue_duration} placeholder="e.g. 8 weeks" onChange={(e) => setForm({ ...form, catalogue_duration: e.target.value })} /></Field>
        <Field label="Delivery format" htmlFor="catalogue-format"><input id="catalogue-format" className={inputClass} maxLength={80} value={form.catalogue_format} placeholder="e.g. Online or Hybrid" onChange={(e) => setForm({ ...form, catalogue_format: e.target.value })} /></Field>
      </div>
      <Field label="Topics (comma separated)" htmlFor="catalogue-tags"><input id="catalogue-tags" className={inputClass} maxLength={600} value={form.catalogue_tags} placeholder="Python, APIs, Automation" onChange={(e) => setForm({ ...form, catalogue_tags: e.target.value })} /></Field>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.catalogue_published} onChange={(e) => setForm({ ...form, catalogue_published: e.target.checked })} /> Publish in the public course catalogue</label>
      <button className="btn-primary" disabled={saving}>Save catalogue details</button>
      {message && <p role="status" className="text-sm text-ink-700">{message}</p>}
    </form>
  </details>;
}
