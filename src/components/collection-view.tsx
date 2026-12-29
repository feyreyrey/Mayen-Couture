import type { Product } from "@/lib/products";
import { ProductGrid } from "./product-grid";

export function CollectionView({ title, intro, products }: { title: string; intro: string; products: Product[] }) {
  return (
    <>
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-3 pt-14 pb-8 md:pt-24 md:pb-12">
        <h1 className="font-display text-poster">{title}</h1>
        <p className="max-w-xs text-lg text-mute">{intro}</p>
      </div>
      <ProductGrid products={products} />
    </>
  );
}
