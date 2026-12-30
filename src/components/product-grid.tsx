"use client";

import { startTransition, useState, ViewTransition } from "react";
import type { Product } from "@/lib/products";
import { ProductCard } from "./product-card";

// Pieces without a price always sort last.
const sorts = {
  featured: { label: "Featured", compare: null },
  low: { label: "Price, low to high", compare: (a: Product, b: Product) => (a.price ?? Infinity) - (b.price ?? Infinity) || 0 },
  high: { label: "Price, high to low", compare: (a: Product, b: Product) => (b.price ?? 0) - (a.price ?? 0) },
} as const;

const categoryLabels: Record<Product["category"], string> = {
  outerwear: "Outerwear",
  dresses: "Dresses",
  caftans: "Caftans",
  sets: "Two-piece sets",
  jumpsuits: "Jumpsuits",
  evening: "Evening",
  tailoring: "Tailoring",
  tops: "Shirts and knits",
  bottoms: "Skirts and trousers",
};

export function ProductGrid({ products }: { products: Product[] }) {
  const [category, setCategory] = useState<Product["category"] | null>(null);
  const [sort, setSort] = useState<keyof typeof sorts>("featured");

  const categories = [...new Set(products.map((p) => p.category))];
  const { compare } = sorts[sort];
  const filtered = products.filter((p) => !category || p.category === category);
  const visible = compare ? filtered.toSorted(compare) : filtered;

  return (
    <>
      <div className="sticky top-(--header) z-20 border-b border-line bg-paper">
        <div className="wrap flex items-center justify-between gap-4 py-2">
          <div className="no-scrollbar flex min-w-0 gap-6 overflow-x-auto" role="group" aria-label="Filter by category">
            {categories.length > 1 &&
              [null, ...categories].map((c) => (
                <button
                  key={c ?? "all"}
                  type="button"
                  aria-pressed={category === c}
                  className="min-h-11 shrink-0 border-b-2 border-transparent text-mute transition-colors hover:text-ink aria-pressed:border-signal aria-pressed:text-ink"
                  onClick={() => startTransition(() => setCategory(c))}
                >
                  {c ? categoryLabels[c] : "All"}
                </button>
              ))}
          </div>
          <label className="flex shrink-0 items-center gap-2">
            <span className="text-mute max-md:sr-only">Sort</span>
            <select
              id="sort"
              value={sort}
              className="min-h-11 max-w-36 bg-transparent text-base md:max-w-none"
              onChange={(e) => {
                const next = e.target.value as keyof typeof sorts;
                startTransition(() => setSort(next));
              }}
            >
              {Object.entries(sorts).map(([key, s]) => (
                <option key={key} value={key}>{s.label}</option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="wrap py-8 md:py-12">
        <p role="status" className="mb-6 text-sm text-mute">
          {visible.length} {visible.length === 1 ? "piece" : "pieces"}
        </p>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-14 xl:grid-cols-4">
          {visible.map((p, i) => (
            <ViewTransition key={p.slug} update="auto" default="none">
              <li>
                <ProductCard product={p} eager={i < 4} sizes="(min-width:1280px) 24vw, (min-width:768px) 32vw, 48vw" />
              </li>
            </ViewTransition>
          ))}
        </ul>
      </div>
    </>
  );
}
