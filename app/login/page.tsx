"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Loader2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Field, inputClass } from "@/components/ui/Field";
import { createClient } from "@/lib/supabase/client";
import { ROUTES } from "@/lib/routes";

export const dynamic = "force-dynamic";

export default function StudentLoginPage() {
  const router = useRouter();
  const supabase = createClient();
  const [checkingSession, setCheckingSession] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [linkLoading, setLinkLoading] = useState(false);
  const [linkSent, setLinkSent] = useState(false);
  const [code, setCode] = useState("");

  // Already signed in? Skip the form entirely.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("message") === "confirmation-failed") {
      setError("We couldn’t confirm that email link. Request a fresh confirmation email and try again.");
    }
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        router.replace(ROUTES.dashboard);
        return;
      }
      setCheckingSession(false);
    });
  }, [router, supabase]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (signInError) {
      setError("Invalid email or password.");
      return;
    }
    router.push(ROUTES.dashboard);
  }

  async function handleEmailSignIn() {
    setError(null);
    setLinkSent(false);
    if (!email.trim()) {
      setError("Enter your email address first.");
      return;
    }
    setLinkLoading(true);
    const { error: linkError } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: {
        shouldCreateUser: false,
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });
    setLinkLoading(false);
    if (linkError) {
      setError("We couldn’t send a sign-in link. Check the email address and try again.");
      return;
    }
    setLinkSent(true);
  }

  async function handleVerifyCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLinkLoading(true);
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: code.trim(),
      type: "email",
    });
    setLinkLoading(false);
    if (verifyError) {
      setError("That code is invalid or expired. Request a new code and try again.");
      return;
    }
    router.replace(ROUTES.dashboard);
  }

  if (checkingSession) {
    return (
      <main className="section-grid-bg flex min-h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-mist" aria-hidden="true" />
      </main>
    );
  }

  return (
    <main className="section-grid-bg flex min-h-screen items-center justify-center py-20">
      <Container className="max-w-sm">
        <div className="glass-panel p-8">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-brand-gradient">
            <Lock className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-center text-xl font-semibold text-white">Student sign in</h1>
          <p className="mt-1 text-center text-sm text-mist">Elora Tech Institute dashboard</p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {error && (
              <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                {error}
              </p>
            )}
            <Field label="Email" htmlFor="email">
              <input
                id="email"
                type="email"
                required
                className={inputClass}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>
            <Field label="Password" htmlFor="password">
              <input
                id="password"
                type="password"
                required
                className={inputClass}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
            <div className="flex justify-end">
              <Link href="/forgot-password?role=student" className="text-xs font-medium text-mist hover:text-white">
                Forgot password?
              </Link>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-60">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : "Sign in"}
            </button>
            {!linkSent && <button type="button" onClick={handleEmailSignIn} disabled={linkLoading} className="btn-secondary min-h-11 w-full !py-2.5 disabled:opacity-60">
              {linkLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : "Email me a one-time code"}
            </button>}
            {linkSent && <form onSubmit={handleVerifyCode} className="space-y-3">
              <p role="status" className="text-center text-xs text-white/70">If an account exists for that email, a code is on its way. Check your inbox and spam folder.</p>
              <Field label="One-time code" htmlFor="emailCode">
                <input id="emailCode" type="text" inputMode="numeric" autoComplete="one-time-code" required maxLength={12} className={`${inputClass} text-center text-lg tracking-[0.25em]`} value={code} onChange={(event) => setCode(event.target.value)} />
              </Field>
              <button type="submit" disabled={linkLoading} className="btn-primary min-h-11 w-full disabled:opacity-60">
                {linkLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : "Verify code and sign in"}
              </button>
              <button type="button" onClick={() => { setLinkSent(false); setCode(""); }} className="min-h-10 w-full text-sm text-signal-400 underline">Use another email or request a new code</button>
            </form>}
          </form>

          <p className="mt-6 text-center text-xs text-mist">
            <span className="block">Already enrolled? Use the account setup link in your enrollment email.</span>
            <span className="mt-3 block">New to ETI? <Link href={ROUTES.signup} className="font-semibold text-signal-400 underline">Create a learner account</Link></span>
          </p>
        </div>
      </Container>
    </main>
  );
}
