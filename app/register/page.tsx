import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { RegistrationForm } from "@/components/RegistrationForm";
import { getPublicListings } from "@/lib/cohorts/publicListings";
import { notFound } from "next/navigation";
import { PublicFooter } from "@/components/sections/PublicFooter";

export const metadata: Metadata = {
  title: "Register",
  description: "Choose an Elora Tech Institute cohort and register for an available programme.",
};

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ cohort?: string }> }) {
  const { cohort: id } = await searchParams;
  const openListings = (await getPublicListings()).filter((item) => item.status === "open" && item.registrationOpen);
  const listing = id ? openListings.find((item) => item.id === id) : undefined;
  if (id && !listing) notFound();
  return (
    <><main className="section-grid-bg min-h-screen py-16 sm:py-28">
      <Container className="max-w-2xl">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-mist hover:text-white">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>

        <div className="mt-8">
          <p className="eyebrow">ETI Cohort</p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{listing ? `Register for ${listing.title}` : "Choose a cohort"}</h1>
          <p className="mt-3 text-sm leading-relaxed text-mist">
            Complete your registration, then choose Paystack or bank transfer to continue with payment.
          </p>
        </div>

        {listing ? <div className="glass-panel mt-8 p-4 sm:mt-10 sm:p-10">
          <RegistrationForm cohortId={listing.id} cohortName={listing.title} cohortFee={listing.tuition} />
        </div> : <div className="mt-8 space-y-3">
          {openListings.length === 0 ? <p className="text-mist">No cohorts are accepting applications right now.</p> :
            openListings.map((item) => <Link key={item.id} href={item.applicationUrl || `/register?cohort=${item.id}`}
              className="glass-panel flex items-center justify-between gap-4 p-5">
              <span><strong>{item.title}</strong><span className="mt-1 block text-sm text-mist">{item.duration} · {item.tuition}</span></span>
              <ArrowLeft className="rotate-180" size={18} />
            </Link>)}
        </div>}

        <p className="mt-6 text-center text-sm text-mist">
          Already started your enrollment?{" "}
          <Link href="/recovery" className="font-medium text-signal-400 underline">
            Continue your enrollment
          </Link>
        </p>
      </Container>
    </main><PublicFooter /></>
  );
}
