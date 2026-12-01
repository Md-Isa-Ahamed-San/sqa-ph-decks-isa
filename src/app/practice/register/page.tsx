"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "~/lib/practice/auth-context";
import { Field } from "~/components/practice/Field";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const result = register(name, email, password, confirmPassword);
    if (!result.ok) {
      setError(result.error ?? "Could not create account.");
      return;
    }
    router.push("/practice/profile");
  }

  return (
    <div className="glass-panel mx-auto max-w-sm p-8">
      <h1 className="font-display text-2xl font-semibold tracking-tight text-[var(--cream)]">
        Create account
      </h1>
      <p className="mt-1.5 text-sm text-[var(--cream-muted)]">
        Already registered?{" "}
        <Link href="/practice/login" className="font-medium text-[var(--accent)] hover:underline">
          Log in
        </Link>
      </p>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <Field label="Full name" name="name" value={name} onChange={setName} placeholder="Jane Doe" autoComplete="name" />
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
          placeholder="At least 8 characters"
          autoComplete="new-password"
        />
        <Field
          label="Confirm password"
          name="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          placeholder="Re-enter your password"
          autoComplete="new-password"
        />

        {error && (
          <p className="rounded-xl bg-[color-mix(in_srgb,var(--red)_12%,transparent)] px-3.5 py-2.5 text-sm font-medium text-[var(--red)]">
            {error}
          </p>
        )}

        <button type="submit" className="practice-btn practice-btn-primary mt-1 px-4 py-2.5 text-sm">
          Create Account
        </button>
      </form>
    </div>
  );
}
