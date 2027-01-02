"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, GraduationCap, Loader2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Field, inputClass } from "@/components/ui/Field";
import { createClient } from "@/lib/supabase/client";
import { ROUTES } from "@/lib/routes";

export const dynamic = "force-dynamic";

export default function StudentSignupPage() {
  const router = useRouter();
  const supabase = createClient();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError("Choose a password with at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("The passwords don’t match.");
      return;
    }

    setLoading(true);
    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        data: { full_name: fullName.trim() },
        emailRedirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(ROUTES.dashboard)}`,
      },
    });
    setLoading(false);

    if (signUpError) {
      setError("We couldn’t create the account. Try signing in or resetting your password if you may already have an ETI account.");
      return;
    }
    if (data.session) {
      router.replace(ROUTES.dashboard);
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
              ? `We sent an account confirmation link to ${email.trim().toLowerCase()}. Confirm your email to open your ETI learner account.`
              : "Explore ETI programmes and keep your learning in one place. Enrolment is handled separately; creating an account does not enrol you in a cohort."}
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
              <Field label="Password" htmlFor="password">
                <input id="password" type="password" required minLength={8} autoComplete="new-password" className={inputClass} value={password} onChange={(event) => setPassword(event.target.value)} />
              </Field>
              <Field label="Confirm password" htmlFor="confirmPassword">
                <input id="confirmPassword" type="password" required minLength={8} autoComplete="new-password" className={inputClass} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
              </Field>
              <button type="submit" disabled={loading} className="btn-primary min-h-12 w-full disabled:opacity-60">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : "Create account"}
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
