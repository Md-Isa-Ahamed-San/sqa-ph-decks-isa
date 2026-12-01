"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "~/lib/practice/auth-context";

export default function ProfilePage() {
  const { user, ready, updateName, logout } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (ready && !user) {
      router.push("/practice/login?redirect=/practice/profile");
    }
    if (user) setName(user.name);
  }, [ready, user, router]);

  if (!ready || !user) {
    return <p className="text-sm text-[var(--cream-muted)]">Loading…</p>;
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    updateName(name);
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="font-display text-2xl font-semibold tracking-tight text-[var(--cream)]">
        Your profile
      </h1>

      <div className="glass-panel mt-6 p-6">
        {editing ? (
          <form onSubmit={handleSave} className="flex flex-col gap-4">
            <label htmlFor="name" className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-[var(--cream)]">Full name</span>
              <input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="glass-input px-3.5 py-2.5 text-sm"
              />
            </label>
            <div className="flex gap-2">
              <button type="submit" className="practice-btn practice-btn-primary px-4 py-2 text-sm">
                Save
              </button>
              <button
                type="button"
                onClick={() => {
                  setName(user.name);
                  setEditing(false);
                }}
                className="practice-btn practice-btn-ghost px-4 py-2 text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <dl className="flex flex-col gap-3 text-sm">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--cream-dim)]">
                  Name
                </dt>
                <dd className="mt-0.5 text-base font-semibold text-[var(--cream)]">
                  {user.name}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--cream-dim)]">
                  Email
                </dt>
                <dd className="mt-0.5 text-base text-[var(--cream)]">{user.email}</dd>
              </div>
            </dl>

            {saved && (
              <p className="mt-3 text-xs font-medium text-[var(--qc-accent)]">
                Profile updated.
              </p>
            )}

            <div className="mt-5 flex gap-2">
              <button onClick={() => setEditing(true)} className="practice-btn practice-btn-dark px-4 py-2 text-sm">
                Edit Profile
              </button>
              <button
                onClick={() => {
                  logout();
                  router.push("/practice");
                }}
                className="practice-btn practice-btn-ghost px-4 py-2 text-sm"
              >
                Log out
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
