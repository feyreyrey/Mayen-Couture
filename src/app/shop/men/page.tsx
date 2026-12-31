import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Men", description: "Menswear from Mayen is coming soon." };

export default function MenPage() {
  return (
    <div className="wrap flex min-h-[70svh] flex-col items-start justify-center gap-8">
      <h1 className="font-display text-poster">Men, coming soon</h1>
      <Link href="/shop/women" className="btn">Shop women</Link>
    </div>
  );
}
