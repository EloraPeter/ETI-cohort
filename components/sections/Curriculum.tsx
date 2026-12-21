import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublicListings } from "@/lib/cohorts/publicListings";

export async function Curriculum() {
  const cohorts = await getPublicListings().catch(() => null);
  return (
    <section id="curriculum" className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Curriculum" title="Explore cohort learning plans"
          description="See the classes and learning outcomes for each published cohort." />
        {!cohorts ? <p className="mt-10 text-mist">Learning plans are temporarily unavailable.</p> :
          cohorts.length === 0 ? <p className="mt-10 text-mist">Learning plans will appear here when cohorts are published.</p> :
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {cohorts.map((cohort) => <li key={cohort.id} className="glass-panel p-6">
              <p className="font-mono text-xs text-signal-400">{cohort.program}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{cohort.title}</h3>
              <p className="mt-2 text-sm text-mist">{cohort.description}</p>
              <Link href={`/cohorts/${cohort.id}`} className="mt-4 inline-block text-sm font-medium text-signal-400 hover:underline">View learning plan</Link>
            </li>)}
          </ul>}
      </Container>
    </section>
  );
}
