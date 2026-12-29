import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { formatPrice } from "@/lib/format";
import { productDetailImage, productImage, type Product } from "@/lib/products";
import { SaveButton } from "./save-button";

export function ProductCard({ product: p, sizes, eager = false }: { product: Product; sizes: string; eager?: boolean }) {
  return (
    <article className="group relative">
      <Link href={`/product/${p.slug}`} className="block">
        <ViewTransition name={`product-${p.slug}`} share="morph" default="none">
          <div className="relative aspect-2/3 overflow-hidden bg-studio">
            <Image src={productImage(p.slug)} alt={`${p.name} in ${p.color.toLowerCase()}`} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover" />
            <Image
              src={productDetailImage(p.slug)}
              alt=""
              fill
              sizes={sizes}
              className="scale-105 object-cover opacity-0 transition duration-700 ease-out-soft [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100"
            />
          </div>
        </ViewTransition>
        <div className="mt-3 flex items-baseline justify-between gap-3">
          <h3 className="font-medium">{p.name}</h3>
          <p className="tabular-nums">{formatPrice(p.price)}</p>
        </div>
        <p className="text-sm text-mute">{p.color}</p>
      </Link>
      <SaveButton slug={p.slug} name={p.name} className="absolute! top-2 right-2 rounded-full bg-paper/85" />
    </article>
  );
}
