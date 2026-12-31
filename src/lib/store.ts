"use client";

import { useSyncExternalStore } from "react";
import { MAX_QTY } from "./limits";
import { getProduct } from "./products";

/** A tiny localStorage-backed store, kept in sync across tabs. */
function createStore<T>(key: string, empty: T, parse: (raw: unknown) => T) {
  let value: T | undefined;
  const listeners = new Set<() => void>();
  const emit = () => listeners.forEach((l) => l());

  const read = (): T => {
    if (value === undefined) {
      try {
        value = parse(JSON.parse(localStorage.getItem(key) ?? "null"));
      } catch {
        value = empty;
      }
    }
    return value;
  };

  const onStorage = (e: StorageEvent) => {
    if (e.key === key || e.key === null) {
      value = undefined;
      emit();
    }
  };

  const subscribe = (listener: () => void) => {
    if (!listeners.size) window.addEventListener("storage", onStorage);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
      if (!listeners.size) window.removeEventListener("storage", onStorage);
    };
  };

  return {
    use: () => useSyncExternalStore(subscribe, read, () => empty),
    set(update: (current: T) => T) {
      value = update(read());
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {
        // Storage can be full or blocked; the bag still works for this visit.
      }
      emit();
    },
  };
}

export type BagLine = { slug: string; size: string; qty: number };

const bag = createStore<BagLine[]>("mayen-bag", [], (raw) =>
  Array.isArray(raw)
    ? raw.filter(
        (l): l is BagLine =>
          !!getProduct(l?.slug)?.sizes.includes(l.size) &&
          getProduct(l.slug)?.price !== undefined &&
          Number.isInteger(l.qty) &&
          l.qty > 0 &&
          l.qty <= MAX_QTY,
      )
    : [],
);

const saved = createStore<string[]>("mayen-saved", [], (raw) =>
  Array.isArray(raw) ? raw.filter((s) => !!getProduct(s)) : [],
);

export const useBag = bag.use;
export const useSaved = saved.use;

const same = (l: BagLine, slug: string, size: string) => l.slug === slug && l.size === size;

export function addToBag(slug: string, size: string) {
  bag.set((lines) =>
    lines.some((l) => same(l, slug, size))
      ? lines.map((l) =>
          same(l, slug, size) ? { ...l, qty: Math.min(l.qty + 1, MAX_QTY) } : l,
        )
      : [...lines, { slug, size, qty: 1 }],
  );
}

/** Setting a quantity of 0 removes the line. */
export function setQty(slug: string, size: string, qty: number) {
  bag.set((lines) =>
    lines.flatMap((l) => {
      if (!same(l, slug, size)) return [l];
      return qty > 0 ? [{ ...l, qty: Math.min(qty, MAX_QTY) }] : [];
    }),
  );
}

export function toggleSaved(slug: string) {
  saved.set((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [...s, slug]));
}

const PENDING = "mayen-checkout";

/** Remembers which payment the current bag belongs to. */
export function startCheckout(reference: string) {
  try {
    localStorage.setItem(PENDING, reference);
  } catch {
    // Without storage the bag simply isn't emptied after paying.
  }
}

/** Empties the bag once its own payment is confirmed. Reopening an old receipt leaves a newer bag alone. */
export function finishCheckout(reference: string) {
  try {
    if (localStorage.getItem(PENDING) !== reference) return;
    localStorage.removeItem(PENDING);
  } catch {
    return;
  }
  bag.set(() => []);
}
