"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { addToBag } from "@/lib/store";
import { openPanel } from "./panel";
import { SaveButton } from "./save-button";

export function AddToBag({ product }: { product: Product }) {
  const only = product.sizes.length === 1 ? product.sizes[0] : null;
  const [size, setSize] = useState<string | null>(only);
  const [error, setError] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!size) return setError(true);
        addToBag(product.slug, size);
        openPanel("bag");
      }}
    >
      <fieldset aria-describedby="size-error">
        <div className="mb-3 flex items-center justify-between">
          <legend className="contents">Size</legend>
          <Link href="/info/size-guide" className="underlined text-sm">Size guide</Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <label
              key={s}
              className="grid min-h-12 min-w-14 cursor-pointer place-items-center border border-line px-3 transition-colors hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-2 has-focus-visible:outline-offset-2"
            >
              <input
                type="radio"
                name="size"
                value={s}
                checked={size === s}
                className="sr-only"
                onChange={() => {
                  setSize(s);
                  setError(false);
                }}
              />
              {s}
            </label>
          ))}
        </div>
        <p id="size-error" role="alert" className="mt-2 min-h-6 text-sm text-signal">
          {error && "Choose a size first."}
        </p>
      </fieldset>
      <div className="mt-2 flex gap-2">
        <button type="submit" className="btn flex-1">Add to bag</button>
        <SaveButton slug={product.slug} name={product.name} className="size-13! border border-line" />
      </div>
    </form>
  );
}
