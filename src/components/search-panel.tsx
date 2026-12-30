"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatPrice } from "@/lib/format";
import { productImage, searchProducts } from "@/lib/products";
import { closePanel, Panel } from "./panel";

const suggestions = ["Caftan", "Dress", "Set", "Jumpsuit", "Indigo"];

export function SearchPanel() {
  const [query, setQuery] = useState("");
  const results = searchProducts(query);
  const close = () => closePanel("search");

  return (
    <Panel id="search" side="top" title="Search">
      <div className="wrap overflow-y-auto pb-10">
        <input
          type="search"
          autoFocus
          aria-label="Search the collection"
          placeholder="Caftan, batik, indigo…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full border-b border-ink bg-transparent py-3 font-display text-3xl outline-none placeholder:text-mute/60 focus:border-signal md:text-5xl"
        />
        {!query.trim() ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {suggestions.map((s) => (
              <button key={s} type="button" className="min-h-11 border border-line px-5 transition-colors hover:border-ink" onClick={() => setQuery(s)}>{s}</button>
            ))}
          </div>
        ) : (
          <>
            <p role="status" className="mt-6 text-mute">
              {results.length ? `${results.length} ${results.length === 1 ? "piece" : "pieces"}` : "No matches. Try a color or a type of garment."}
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
              {results.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link href={`/product/${p.slug}`} onClick={close} className="group block">
                    <div className="relative aspect-2/3 overflow-hidden bg-studio">
                      <Image src={productImage(p.slug)} alt="" fill sizes="(min-width:1024px) 16vw, 45vw" className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105" />
                    </div>
                    <p className="mt-2 text-sm font-medium">{p.name}</p>
                    <p className="text-sm text-mute">{formatPrice(p.price)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </Panel>
  );
}
