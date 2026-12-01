"use client";

import Link from "next/link";
import { ArrowLeft, Palette, ShoppingBag, User } from "lucide-react";
import { useAuth } from "~/lib/practice/auth-context";
import { useCart } from "~/lib/practice/cart-context";
import { useTheme } from "~/components/viewer/ThemeContext";

export function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useCart();
  const { toggleModal } = useTheme();

  return (
    <header className="glass-panel sticky top-4 z-20 mx-auto flex max-w-5xl items-center justify-between rounded-2xl px-6 py-3.5">
      <div className="flex items-center gap-5">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--cream-muted)] transition-colors hover:text-[var(--cream)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Deck Hub
        </Link>
        <div className="hidden h-5 w-px bg-[var(--gray-line)] sm:block" />
        <Link
          href="/practice"
          className="font-display text-lg font-semibold tracking-tight text-[var(--cream)]"
        >
          Northwood Goods
        </Link>
      </div>

      <nav className="flex items-center gap-4 text-sm font-medium text-[var(--cream)]">
        <button
          onClick={toggleModal}
          aria-label="Switch theme"
          title="Switch theme (press T)"
          className="practice-btn practice-btn-ghost h-8 w-8 !px-0"
        >
          <Palette className="h-3.5 w-3.5" />
        </button>

        <Link
          href="/practice/cart"
          className="group relative flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
        >
          <ShoppingBag className="h-4 w-4" />
          Cart
          {count > 0 && (
            <span className="practice-badge absolute -right-3 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full px-1 font-mono text-[10px] font-semibold">
              {count}
            </span>
          )}
        </Link>

        {user ? (
          <>
            <Link
              href="/practice/profile"
              className="flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
            >
              <User className="h-4 w-4" />
              {user.name.split(" ")[0]}
            </Link>
            <button onClick={logout} className="practice-btn practice-btn-ghost px-3.5 py-1.5 text-xs">
              Log out
            </button>
          </>
        ) : (
          <>
            <Link href="/practice/login" className="transition-colors hover:text-[var(--accent)]">
              Log in
            </Link>
            <Link href="/practice/register" className="practice-btn practice-btn-primary px-3.5 py-1.5 text-xs">
              Create Account
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}
