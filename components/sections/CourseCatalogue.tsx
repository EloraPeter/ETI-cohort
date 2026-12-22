"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Course = { id: string; name: string; description: string; category: string; level: string; duration: string; format: string; tags: string[] };

export function CourseCatalogue({ courses, unavailable = false }: { courses: Course[]; unavailable?: boolean }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = useMemo(() => [...new Set(courses.map((course) => course.category))].sort(), [courses]);
  const filtered = courses.filter((course) => (!category || course.category === category) &&
    [course.name, course.description, course.category, course.level].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <section id="courses" className="scroll-mt-20 py-14 sm:py-24">
    <Container>
      <SectionHeading eyebrow="Course catalogue" title="Explore ETI courses" description="Find a learning plan by subject or level and see its class outline." />
      <div className="mt-7 grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:grid-cols-[1fr_14rem]">
        <label className="flex min-w-0 items-center gap-2 rounded-xl bg-ink-800 px-3">
          <Search size={18} className="shrink-0 text-mist" />
          <input type="search" aria-label="Search courses" placeholder="Search courses" value={query} onChange={(e) => setQuery(e.target.value)}
            className="min-h-12 w-full min-w-0 bg-transparent text-base text-white outline-none placeholder:text-mist" />
        </label>
        <select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)}
          className="min-h-12 rounded-xl border border-white/10 bg-ink-800 px-3 text-base text-white">
          <option value="">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}
        </select>
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-mist">{filtered.length} {filtered.length === 1 ? "course" : "courses"}</p>
      {unavailable ? <p className="mt-4 text-mist">The catalogue is temporarily unavailable.</p> :
        !filtered.length ? <p className="mt-4 text-mist">{courses.length ? "No courses match your search." : "No courses have been published yet."}</p> :
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => <article key={course.id} className="glass-panel flex flex-col p-5 sm:p-6">
            <p className="font-mono text-xs uppercase tracking-wide text-sky-400">{course.category}{course.level ? ` · ${course.level}` : ""}</p>
            <h3 className="mt-3 text-xl font-semibold">{course.name}</h3>
            {course.description && <p className="mt-2 flex-1 text-sm leading-relaxed text-mist">{course.description}</p>}
            {(course.duration || course.format) && <p className="mt-3 text-xs text-white/70">{[course.duration, course.format].filter(Boolean).join(" · ")}</p>}
            {course.tags.length > 0 && <ul aria-label="Topics covered" className="mt-3 flex flex-wrap gap-2">{course.tags.slice(0, 5).map((tag) => <li key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-mist">{tag}</li>)}</ul>}
            <Link href={`/courses/${course.id}`} className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-signal-400">View course <ArrowRight size={16} /></Link>
          </article>)}
        </div>}
    </Container>
  </section>;
}
