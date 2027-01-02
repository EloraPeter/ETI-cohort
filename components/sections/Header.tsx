"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { GraduationCap, Menu } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ROUTES } from "@/lib/routes";
import { createClient } from "@/lib/supabase/client";

const navLinks = [
  { href: "#curriculum", label: "Curriculum" },
  { href: "#projects", label: "Projects" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [authState, setAuthState] = useState<"checking" | "signed-in" | "signed-out">("checking");

  useEffect(() => {
    const supabase = createClient();
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (mounted) setAuthState(data.session ? "signed-in" : "signed-out");
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) setAuthState(session ? "signed-in" : "signed-out");
    });
    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signedIn = authState === "signed-in";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink-900/70 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Image
              src="/eti-logo1.jpg"
              alt="ETI Logo"
              width={45}
              height={45}
              className="h-[45px] w-[45px] rounded-[3px] bg-[#1D4ED8] object-cover flex-shrink-0"
            />

            <div className="font-display text-left font-semibold text-white leading-[1.2]">
              <div className="text-base">
                Elora<span className="text-[#F59E0B]">Tech</span>
              </div>

              <p className="m-0 text-[10px] font-normal uppercase tracking-[0.25em] text-white/50">
                Institute
              </p>
            </div>
          </div>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-mist transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <details className="relative lg:hidden">
          <summary aria-label="Open navigation menu" className="flex min-h-11 min-w-11 cursor-pointer list-none items-center justify-center rounded-lg border border-white/20 text-white">
            <Menu className="h-5 w-5" aria-hidden="true" />
          </summary>
          <nav aria-label="Mobile primary" className="absolute right-0 z-30 mt-2 w-56 rounded-xl border border-white/10 bg-ink-800 p-2 shadow-lg">
            <Link href="/" className="block rounded-lg px-3 py-3 text-sm text-white hover:bg-white/10">Cohort home</Link>
            {navLinks.map((link) => <a key={link.href} href={link.href} className="block rounded-lg px-3 py-3 text-sm text-white hover:bg-white/10">{link.label}</a>)}
            {signedIn ? (
              <Link href={ROUTES.dashboard} className="block rounded-lg px-3 py-3 text-sm text-white hover:bg-white/10">My learning</Link>
            ) : (
              <>
                <Link href={ROUTES.login} className="block rounded-lg px-3 py-3 text-sm text-white hover:bg-white/10">Student sign in</Link>
                {authState === "signed-out" && <Link href={ROUTES.signup} className="block rounded-lg px-3 py-3 text-sm text-white hover:bg-white/10">Create learner account</Link>}
              </>
            )}
          </nav>
        </details>

        {/* Visible at every breakpoint (not just md:flex like the anchor nav
            above) — existing students need this on mobile too. */}
        <div className="flex items-center gap-2 sm:gap-3">
          {signedIn ? (
            <Link href={ROUTES.dashboard} className="btn-primary min-h-11 !px-3 !py-2.5 !text-xs sm:!px-5 sm:!text-sm">My learning</Link>
          ) : (
            <>
              {authState === "signed-out" && <Link href={ROUTES.signup} className="hidden rounded-lg px-2 py-2 text-xs font-medium text-white/75 transition-colors hover:text-white lg:inline-flex lg:text-sm">Create account</Link>}
              <Link href={ROUTES.login} className="flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-white/80 transition-colors hover:bg-white/[0.06] hover:text-white sm:px-4 sm:text-sm">
                <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                <span className="hidden sm:inline">Student Portal</span>
                <span className="sm:hidden">Portal</span>
              </Link>
              {authState === "signed-out" && <Link href="/register" className="btn-primary min-h-11 !px-3 !py-2.5 !text-xs sm:!px-5 sm:!text-sm"><span className="sm:hidden">Apply</span><span className="hidden sm:inline">Register Now</span></Link>}
            </>
          )}
        </div>
      </Container>
    </header>
  );
}
