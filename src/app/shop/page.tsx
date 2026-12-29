import type { Metadata } from "next";
import { CollectionView } from "@/components/collection-view";
import { products } from "@/lib/products";

export const metadata: Metadata = { title: "Shop everything" };

export default function ShopPage() {
  return <CollectionView title="Everything" intro="The full collection, women's and men's." products={products} />;
}
