import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getPublicListings } from "@/lib/cohorts/publicListings";

export async function Pricing() {
  const cohorts = await getPublicListings().catch(() => null);
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Fees" title="Cohort fees" description="Review the fee and duration for each published cohort." />
        {!cohorts ? <p className="mt-8 text-mist">Fees are temporarily unavailable.</p> :
          !cohorts.length ? <p className="mt-8 text-mist">Fees will appear when cohorts are published.</p> :
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cohorts.map((cohort) => <div key={cohort.id} className="glass-panel p-6">
              <h3 className="text-lg font-semibold">{cohort.title}</h3>
              <p className="mt-3 font-display text-2xl font-semibold">{cohort.tuition}</p>
              <p className="mt-1 text-sm text-mist">{cohort.duration}</p>
              <Link href={`/cohorts/${cohort.id}`} className="mt-4 inline-block text-sm text-signal-400 hover:underline">View cohort</Link>
            </div>)}
          </div>}
      </Container>
    </section>
  );
}
