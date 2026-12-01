"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "~/lib/practice/auth-context";
import { Field } from "~/components/practice/Field";
import { DEMO_ACCOUNT } from "~/lib/practice/mock-data";

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") ?? "/practice";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = login(email, password);
    if (!result.ok) {
      setError(result.error ?? "Could not log in.");
      return;
    }
    router.push(redirectTo);
  }

  return (
    <div className="glass-panel mx-auto max-w-sm p-8">
      <h1 className="font-display text-2xl font-semibold tracking-tight text-[var(--cream)]">
        Log in
      </h1>
      <p className="mt-1.5 text-sm text-[var(--cream-muted)]">
        New here?{" "}
        <Link href="/practice/register" className="font-medium text-[var(--accent)] hover:underline">
          Create an account
        </Link>
      </p>

      <div className="mt-5 rounded-xl border border-[var(--gray-line)] bg-[color-mix(in_srgb,var(--bg-card)_70%,transparent)] px-4 py-3 text-xs text-[var(--cream-muted)]">
        <p className="font-semibold text-[var(--cream)]">Demo account</p>
        <p className="mt-0.5 font-mono">{DEMO_ACCOUNT.email}</p>
        <p className="font-mono">{DEMO_ACCOUNT.password}</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <Field
          label="Email"
          name="email"
          type="email"
          value={email}
          onChange={setEmail}
          placeholder="you@example.com"
          autoComplete="email"
        />
        <Field
          label="Password"
          name="password"
          type="password"
          value={password}
          onChange={setPassword}
          placeholder="••••••••"
          autoComplete="current-password"
        />

        {error && (
          <p className="rounded-xl bg-[color-mix(in_srgb,var(--red)_12%,transparent)] px-3.5 py-2.5 text-sm font-medium text-[var(--red)]">
            {error}
          </p>
        )}

        <button type="submit" className="practice-btn practice-btn-primary mt-1 px-4 py-2.5 text-sm">
          Log in
        </button>
      </form>
    </div>
  );
}
