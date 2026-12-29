"use client";

import Link from "next/link";
import { getProduct } from "@/lib/products";
import { useSaved } from "@/lib/store";
import { ProductCard } from "./product-card";

export function SavedList() {
  const saved = useSaved().flatMap((slug) => getProduct(slug) ?? []);
  if (!saved.length) {
    return (
      <div className="space-y-6">
        <p className="text-lg">Tap the heart on any piece to keep it here.</p>
        <Link href="/shop" className="btn">Browse everything</Link>
      </div>
    );
  }
  return (
    <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
      {saved.map((p) => (
        <li key={p.slug}><ProductCard product={p} sizes="(min-width:1280px) 24vw, (min-width:768px) 32vw, 48vw" /></li>
      ))}
    </ul>
  );
}
