import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollectionView } from "@/components/collection-view";
import { collections, products } from "@/lib/products";

export const dynamicParams = false;
export const generateStaticParams = () =>
  Object.keys(collections).map((collection) => ({ collection }));

export async function generateMetadata({ params }: PageProps<"/shop/[collection]">): Promise<Metadata> {
  const c = collections[(await params).collection];
  return c ? { title: c.title, description: c.intro } : {};
}

export default async function CollectionPage({ params }: PageProps<"/shop/[collection]">) {
  const { collection } = await params;
  const c = collections[collection];
  if (!c) notFound();
  return <CollectionView key={collection} title={c.title} intro={c.intro} products={products.filter(c.match)} />;
}
