import { PRODUCTS } from "~/lib/practice/mock-data";
import { ProductCard } from "~/components/practice/ProductCard";

export default function PracticeStorefront() {
  return (
    <div className="flex flex-col gap-10">
      <div className="glass-panel px-8 py-10 text-center">
        <p className="practice-chip inline-flex items-center rounded-full px-3 py-1 font-mono text-xs uppercase tracking-widest">
          QA Practice Sandbox
        </p>
        <h1 className="font-display mt-4 text-3xl font-semibold tracking-tight text-[var(--cream)] sm:text-4xl">
          Everyday goods, well made.
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--cream-muted)]">
          A small mocked storefront for practicing test design, UI validation,
          and bug reporting — register an account, add items to your cart, and
          walk through checkout.
        </p>
      </div>

      <div>
        <h2 className="font-display mb-5 text-lg font-semibold text-[var(--cream)]">
          All Products
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
