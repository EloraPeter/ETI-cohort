"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { createClient } from "@/lib/supabase/client";
import { ROUTES } from "@/lib/routes";

export function FinalCTA() {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) setSignedIn(Boolean(data.session));
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) setSignedIn(Boolean(session));
    });
    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="glass-panel relative overflow-hidden px-8 py-16 text-center sm:px-16">
          <div className="absolute inset-0 -z-10 bg-brand-gradient opacity-20" aria-hidden="true" />
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Ready to start your tech journey?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-mist">
            Explore available cohorts and choose the programme that fits your goals.
          </p>
          <Link href={signedIn ? ROUTES.dashboard : "/register"} className="btn-primary mt-8">
            {signedIn ? "My learning" : "Explore cohorts"}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
