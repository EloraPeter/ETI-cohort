"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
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
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [codeSent, setCodeSent] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (password.length < 8) {
      setError("Choose a password with at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Those passwords don’t match.");
      return;
    }
    setLoading(true);
    const { error: signUpError } = await supabase.auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: {
        shouldCreateUser: true,
        data: { full_name: fullName.trim() },
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });
    setLoading(false);

    if (signUpError) {
      setError("We couldn’t create the account. Try signing in or resetting your password if you may already have an ETI account.");
      return;
    }
    setCodeSent(true);
  }

  async function verifyCode(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setLoading(true);
    const { error: verifyError } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: code.trim(),
      type: "email",
    });
    setLoading(false);
    if (verifyError) {
      setError("That code is invalid or expired. Request a new code and try again.");
      return;
    }
    const { error: passwordError } = await supabase.auth.updateUser({ password });
    if (passwordError) {
      setError("Your email is verified, but we couldn’t save the password. Use Forgot password? to set it securely.");
      return;
    }
    router.replace(ROUTES.dashboard);
  }

  return (
    <main className="section-grid-bg flex min-h-screen items-center justify-center px-4 py-12 sm:py-20">
      <Container className="max-w-md">
        <div className="glass-panel p-6 sm:p-8">
          <Link href="/" className="text-sm text-mist hover:text-white">← ETI home</Link>
          <div className="mx-auto mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-signal-500/15 text-signal-400">
            {codeSent ? <CheckCircle2 className="h-6 w-6" aria-hidden="true" /> : <GraduationCap className="h-6 w-6" aria-hidden="true" />}
          </div>
          <h1 className="mt-4 text-center text-2xl font-semibold">{codeSent ? "Enter your email code" : "Create your learner account"}</h1>
          <p className="mt-2 text-center text-sm leading-relaxed text-mist">
            {codeSent
              ? `Enter the one-time code sent to ${email.trim().toLowerCase()}. It verifies your email and signs you in.`
              : "Explore ETI programmes and keep your learning in one place. Use your email to create or access an account; enrolment is handled separately."}
          </p>

          {!codeSent && (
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
                {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : "Continue with email"}
              </button>
            </form>
          )}

          {codeSent && (
            <form onSubmit={verifyCode} className="mt-7 space-y-4">
              {error && <p role="alert" className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">{error}</p>}
              <Field label="One-time code" htmlFor="code">
                <input id="code" type="text" inputMode="numeric" autoComplete="one-time-code" required maxLength={12} className={`${inputClass} text-center text-lg tracking-[0.25em]`} value={code} onChange={(event) => setCode(event.target.value)} />
              </Field>
              <button type="submit" disabled={loading} className="btn-primary min-h-12 w-full disabled:opacity-60">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : "Verify email and continue"}
              </button>
              <button type="button" onClick={() => { setCodeSent(false); setCode(""); setError(null); }} className="min-h-11 w-full text-sm font-medium text-signal-400 underline">Use another email or request a new code</button>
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
