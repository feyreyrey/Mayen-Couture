import type { Metadata } from "next";
import { SavedList } from "@/components/saved-list";

export const metadata: Metadata = { title: "Saved pieces" };

export default function SavedPage() {
  return (
    <div className="wrap min-h-[60svh] py-14 md:py-24">
      <h1 className="mb-12 font-display text-poster">Saved</h1>
      <SavedList />
    </div>
  );
}
