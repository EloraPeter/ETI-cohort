import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { getPublicCourses } from "@/lib/courses/publicCourses";
import { getPublicListings } from "@/lib/cohorts/publicListings";
import { createAdminClient } from "@/lib/supabase/admin";
import { PublicFooter } from "@/components/sections/PublicFooter";
import { ShareCourse } from "@/components/ui/ShareCourse";

export const dynamic = "force-dynamic";

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = (await getPublicCourses()).find((item) => item.id === id);
  if (!course) notFound();
  const [{ data: classes, error }, cohorts] = await Promise.all([
    createAdminClient().from("curriculum_classes").select("id, class_number, week_number, week_theme, title, outcome")
      .eq("curriculum_id", id).order("class_number"),
    getPublicListings().catch(() => []),
  ]);
  const offerings = cohorts.filter((item) => item.curriculumId === id);
  return <><main className="section-grid-bg min-h-screen py-10 sm:py-20">
    <Container className="max-w-4xl">
      <Link href="/#courses" className="inline-flex min-h-11 items-center gap-2 text-sm text-signal-400"><ArrowLeft size={16} /> All courses</Link>
      <p className="eyebrow mt-6">{course.category}{course.level ? ` · ${course.level}` : ""}</p>
      <h1 className="mt-3 text-3xl font-semibold sm:text-5xl">{course.name}</h1>
      {course.description && <p className="mt-4 max-w-2xl leading-relaxed text-mist">{course.description}</p>}
      <ShareCourse id={id} />
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Course outline</h2>
        {error ? <p className="mt-4 text-mist">The outline is temporarily unavailable.</p> :
          !classes?.length ? <p className="mt-4 text-mist">The class outline will be shared here when ready.</p> :
          <ol className="mt-4 space-y-3">{classes.map((item) => <li key={item.id} className="glass-panel p-4 sm:p-6">
            <p className="font-mono text-xs text-signal-400">Week {item.week_number} · Class {item.class_number}</p>
            <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-mist">{item.outcome}</p>
          </li>)}</ol>}
      </section>
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">Cohort offerings</h2>
        {!offerings.length ? <p className="mt-3 text-mist">No published cohort offerings for this course yet.</p> :
          <div className="mt-4 grid gap-3 sm:grid-cols-2">{offerings.map((item) => <Link key={item.id} href={`/cohorts/${item.id}`} className="glass-panel p-5">
            <span className="font-semibold">{item.title}</span><span className="mt-1 block text-sm text-mist">{item.startDate} · {item.duration} · {item.tuition}</span>
            <span className="mt-3 inline-flex items-center gap-1 text-sm text-signal-400">View cohort <ArrowRight size={15} /></span>
          </Link>)}</div>}
      </section>
    </Container>
  </main><PublicFooter /></>;
}
