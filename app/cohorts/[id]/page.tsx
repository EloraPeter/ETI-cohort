import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getPublicListings } from "@/lib/cohorts/publicListings";
import { createAdminClient } from "@/lib/supabase/admin";
import { PublicFooter } from "@/components/sections/PublicFooter";
import { CohortReminder } from "@/components/ui/CohortReminder";
import { remindersConfigured } from "@/lib/email/cohortReminders";

export const dynamic = "force-dynamic";

export default async function CohortDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cohort = (await getPublicListings()).find((item) => item.id === id);
  if (!cohort) notFound();
  const db = createAdminClient();
  const { data: classes, error } = cohort.curriculumId
    ? await db.from("curriculum_classes").select("id, class_number, week_number, title, outcome")
      .eq("curriculum_id", cohort.curriculumId).order("class_number", { ascending: true })
    : { data: [], error: null };
  return (
    <><main className="section-grid-bg min-h-screen py-12 text-white sm:py-20">
      <Container className="max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-mist hover:text-white"><ArrowLeft size={16} /> All cohorts</Link>
        <p className="eyebrow mt-8">{cohort.program}</p>
        <h1 className="mt-3 text-3xl font-semibold sm:text-5xl">{cohort.title}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-mist">{cohort.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
          {[cohort.startDate, cohort.duration, cohort.format, cohort.tuition].map((value, i) =>
            <span key={i} className="max-w-full break-words rounded-full border border-white/15 px-4 py-2 text-sm text-white/85">{value}</span>)}
        </div>
        {cohort.status === "open" && cohort.registrationOpen && <Link className="btn-primary mt-6" href={cohort.applicationUrl || `/register?cohort=${cohort.id}`}>Apply now <ArrowRight size={16} /></Link>}
        {cohort.status !== "completed" && cohort.status !== "open" && remindersConfigured(id) && <CohortReminder cohortId={id} />}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold">What you’ll learn</h2>
          {error ? <p className="mt-4 text-mist">The curriculum is temporarily unavailable.</p> :
            !classes?.length ? <p className="mt-4 text-mist">The class schedule will be shared here when it is ready.</p> :
            <ol className="mt-5 space-y-3">{classes.map((cls) =>
              <li key={cls.id} className="glass-panel p-5">
                <p className="font-mono text-xs text-signal-400">Week {cls.week_number} · Class {cls.class_number}</p>
                <h3 className="mt-2 text-lg font-semibold">{cls.title}</h3>
                {cls.outcome && <p className="mt-1 text-sm leading-relaxed text-mist">{cls.outcome}</p>}
              </li>)}</ol>}
        </section>
      </Container>
    </main><PublicFooter /></>
  );
}
