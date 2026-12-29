"use client";

import { toggleSaved, useSaved } from "@/lib/store";
import { HeartIcon } from "./icons";

export function SaveButton({ slug, name, className = "" }: { slug: string; name: string; className?: string }) {
  const isSaved = useSaved().includes(slug);
  return (
    <button
      type="button"
      aria-label={`Save ${name}`}
      aria-pressed={isSaved}
      onClick={() => toggleSaved(slug)}
      className={`grid size-11 place-items-center transition-[color,scale] duration-300 hover:text-signal active:scale-80 ${isSaved ? "text-signal" : ""} ${className}`}
    >
      <HeartIcon filled={isSaved} />
    </button>
  );
}
