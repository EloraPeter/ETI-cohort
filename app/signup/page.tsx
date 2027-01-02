"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, GraduationCap, Loader2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Field, inputClass } from "@/components/ui/Field";
import { createClient } from "@/lib/supabase/client";
import { ROUTES } from "@/lib/routes";

export const dynamic = "force-dynamic";

export default function StudentSignupPage() {
  const supabase = createClient();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const { error: signUpError } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: {
        shouldCreateUser: true,
        data: { full_name: fullName.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(ROUTES.dashboard)}`,
      },
    });
    setLoading(false);

    if (signUpError) {
      setError("We couldn’t create the account. Try signing in or resetting your password if you may already have an ETI account.");
      return;
    }
    setEmailSent(true);
  }

  return (
    <main className="section-grid-bg flex min-h-screen items-center justify-center px-4 py-12 sm:py-20">
      <Container className="max-w-md">
        <div className="glass-panel p-6 sm:p-8">
          <Link href="/" className="text-sm text-mist hover:text-white">← ETI home</Link>
          <div className="mx-auto mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-signal-500/15 text-signal-400">
            {emailSent ? <CheckCircle2 className="h-6 w-6" aria-hidden="true" /> : <GraduationCap className="h-6 w-6" aria-hidden="true" />}
          </div>
          <h1 className="mt-4 text-center text-2xl font-semibold">{emailSent ? "Check your inbox" : "Create your learner account"}</h1>
          <p className="mt-2 text-center text-sm leading-relaxed text-mist">
            {emailSent
              ? `If an ETI account can use this address, a secure sign-in link is on its way to ${email.trim().toLowerCase()}. Open it to verify your email and continue.`
              : "Explore ETI programmes and keep your learning in one place. Use your email to create or access an account; enrolment is handled separately."}
          </p>

          {!emailSent && (
            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              {error && <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</p>}
              <Field label="Full name" htmlFor="fullName">
                <input id="fullName" type="text" required maxLength={100} autoComplete="name" className={inputClass} value={fullName} onChange={(event) => setFullName(event.target.value)} />
              </Field>
              <Field label="Email" htmlFor="email">
                <input id="email" type="email" required autoComplete="email" className={inputClass} value={email} onChange={(event) => setEmail(event.target.value)} />
              </Field>
              <button type="submit" disabled={loading} className="btn-primary min-h-12 w-full disabled:opacity-60">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : "Continue with email"}
              </button>
            </form>
          )}

          <p className="mt-6 text-center text-sm text-mist">
            Already have an account? <Link href={ROUTES.login} className="font-semibold text-signal-400 underline">Sign in</Link>
          </p>
        </div>
      </Container>
    </main>
  );
}
