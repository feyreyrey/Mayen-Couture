import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { AddToBag } from "@/components/add-to-bag";
import { ProductCard } from "@/components/product-card";
import { SaveButton } from "@/components/save-button";
import { formatPrice } from "@/lib/format";
import { collections, getProduct, productDetailImage, productImage, products, relatedProducts } from "@/lib/products";

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p
    ? { title: p.name, description: p.description, openGraph: { images: [productImage(p.slug)] } }
    : {};
}

const notes = [
  { title: "Fabric and care", body: "Composition and care instructions for this piece will appear here." },
  { title: "Fit", body: "Measurements and fit notes for this piece will appear here." },
  { title: "Shipping and returns", body: "Delivery and return details will appear here." },
];

export default async function ProductPage({ params }: PageProps<"/product/[slug]">) {
  const p = getProduct((await params).slug);
  if (!p) notFound();

  return (
    <>
      <div className="grid lg:grid-cols-[1.15fr_1fr]">
        <div className="no-scrollbar grid gap-1 max-lg:flex max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto">
          <ViewTransition name={`product-${p.slug}`} share="morph" default="none">
            <div className="relative aspect-2/3 bg-studio max-lg:w-[92vw] max-lg:shrink-0 max-lg:snap-start">
              <Image src={productImage(p.slug)} alt={`${p.name} in ${p.color.toLowerCase()}`} fill preload sizes="(min-width:1024px) 54vw, 92vw" className="object-cover" />
            </div>
          </ViewTransition>
          <div className="relative aspect-2/3 bg-studio max-lg:w-[92vw] max-lg:shrink-0 max-lg:snap-start">
            <Image src={productDetailImage(p.slug)} alt={`${p.name}, close view`} fill sizes="(min-width:1024px) 54vw, 92vw" className="object-cover" />
          </div>
        </div>

        <div className="px-[clamp(1rem,4vw,3.5rem)] py-10 lg:py-14">
          <div className="mx-auto max-w-lg lg:sticky lg:top-[calc(var(--header)+2rem)]">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-mute">
              <Link href={`/shop/${p.gender}`} className="hover:text-ink">{collections[p.gender].title}</Link>
              {" / "}
              <Link href={`/shop/${p.category}`} className="hover:text-ink">{collections[p.category].title}</Link>
            </nav>
            <h1 className="font-display text-title">{p.name}</h1>
            <p className="mt-3 text-xl tabular-nums">{formatPrice(p.price)}</p>
            <p className="mt-6 text-lg">{p.description}</p>
            <p className="mt-6 mb-6"><span className="text-mute">Color</span> {p.color}</p>
            {p.price !== undefined ? (
              <AddToBag key={p.slug} product={p} />
            ) : (
              <div className="flex items-center gap-4 border-y border-line py-4">
                <p className="flex-1">Not available to order yet. Save it to find it again easily.</p>
                <SaveButton slug={p.slug} name={p.name} className="size-13! shrink-0 border border-line" />
              </div>
            )}
            <div className="mt-10 border-t border-line">
              {notes.map((n) => (
                <details key={n.title} name="product-notes" className="accordion border-b border-line">
                  <summary className="flex min-h-14 list-none items-center justify-between">
                    {n.title}
                    <span aria-hidden className="plus text-2xl font-light" />
                  </summary>
                  <p className="pb-5 text-mute">{n.body}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="wrap py-20 md:py-28">
        <h2 className="mb-10 font-display text-title">Wear it with, or instead</h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {relatedProducts(p).map((r) => (
            <li key={r.slug} className="reveal">
              <ProductCard product={r} sizes="(min-width:1024px) 24vw, 48vw" />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
