"use client";

import {
  Headphones,
  Package,
  Coffee,
  Lamp,
  BookOpen,
  Droplet,
  Plus,
} from "lucide-react";
import type { Product, ProductIcon } from "~/lib/practice/mock-data";
import { useCart } from "~/lib/practice/cart-context";

const ICONS: Record<ProductIcon, typeof Headphones> = {
  earbuds: Headphones,
  tote: Package,
  mug: Coffee,
  lamp: Lamp,
  notebook: BookOpen,
  bottle: Droplet,
};

const TILE_ACCENTS = ["var(--accent)", "var(--qc-accent)", "var(--test-accent)"];

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addToCart } = useCart();
  const Icon = ICONS[product.icon];
  const tileAccent = TILE_ACCENTS[index % TILE_ACCENTS.length];

  return (
    <div className="glass-panel glass-interactive group flex flex-col overflow-hidden">
      <div
        className="practice-icon-tile flex h-40 items-center justify-center"
        style={{ "--tile-accent": tileAccent } as React.CSSProperties}
      >
        <Icon
          className="h-12 w-12 transition-transform duration-300 group-hover:scale-110"
          style={{ color: tileAccent }}
          strokeWidth={1.25}
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--cream-dim)]">
            {product.category}
          </p>
          <h3 className="mt-1 text-base font-semibold text-[var(--cream)]">
            {product.name}
          </h3>
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-semibold text-[var(--cream)]">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={() => addToCart(product.id)}
            className="practice-btn practice-btn-primary px-3.5 py-2 text-xs"
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
