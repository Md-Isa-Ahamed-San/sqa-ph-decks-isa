"use client";

import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "~/lib/practice/cart-context";
import { getProduct } from "~/lib/practice/mock-data";

export default function CartPage() {
  const { lines, ready, subtotal, setQty, removeFromCart } = useCart();

  if (!ready) {
    return <p className="text-sm text-[var(--cream-muted)]">Loading…</p>;
  }

  if (lines.length === 0) {
    return (
      <div className="glass-panel mx-auto max-w-md p-10 text-center">
        <h1 className="font-display text-xl font-semibold text-[var(--cream)]">Your cart is empty</h1>
        <p className="mt-2 text-sm text-[var(--cream-muted)]">
          Browse the storefront and add a few items.
        </p>
        <Link href="/practice" className="practice-btn practice-btn-primary mt-5 inline-flex px-4 py-2 text-sm">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-display text-2xl font-semibold tracking-tight text-[var(--cream)]">
        Your cart
      </h1>

      <div className="mt-6 flex flex-col gap-3">
        {lines.map((line) => {
          const product = getProduct(line.productId);
          if (!product) return null;
          return (
            <div
              key={line.productId}
              className="glass-panel flex items-center justify-between gap-4 px-5 py-4"
            >
              <div>
                <p className="font-semibold text-[var(--cream)]">{product.name}</p>
                <p className="text-sm text-[var(--cream-muted)]">${product.price.toFixed(2)} each</p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 rounded-full border border-[var(--gray-line)] px-2 py-1">
                  <button
                    onClick={() => setQty(line.productId, line.qty - 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--cream)] transition-colors hover:bg-[color-mix(in_srgb,var(--accent)_15%,transparent)]"
                    aria-label={`Decrease quantity of ${product.name}`}
                  >
                    <Minus className="h-3 w-3" />
                  </button>
                  <span className="w-5 text-center font-mono text-sm text-[var(--cream)]">{line.qty}</span>
                  <button
                    onClick={() => setQty(line.productId, line.qty + 1)}
                    className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--cream)] transition-colors hover:bg-[color-mix(in_srgb,var(--accent)_15%,transparent)]"
                    aria-label={`Increase quantity of ${product.name}`}
                  >
                    <Plus className="h-3 w-3" />
                  </button>
                </div>

                <span className="w-16 text-right font-semibold text-[var(--cream)]">
                  ${(product.price * line.qty).toFixed(2)}
                </span>

                <button
                  onClick={() => removeFromCart(line.productId)}
                  className="text-[var(--cream-dim)] transition-colors hover:text-[var(--red)]"
                  aria-label={`Remove ${product.name} from cart`}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="glass-panel mt-6 flex items-center justify-between px-5 py-4">
        <span className="text-sm font-medium text-[var(--cream-muted)]">Subtotal</span>
        <span className="text-lg font-semibold text-[var(--cream)]">
          ${subtotal.toFixed(2)}
        </span>
      </div>

      <Link
        href="/practice/checkout"
        className="practice-btn practice-btn-primary mt-5 flex w-full px-4 py-3 text-sm"
      >
        Proceed to Checkout
      </Link>
    </div>
  );
}
