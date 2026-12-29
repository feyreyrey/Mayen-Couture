import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = { title: "Our story" };

export default function OurStoryPage() {
  return (
    <>
      <div className="wrap grid gap-10 py-14 md:py-24 lg:grid-cols-2 lg:items-end">
        <h1 className="font-display text-poster">Our story</h1>
        <p className="max-w-xl text-lg">
          This is where Mayen introduces itself: who started it, where the clothes are made, and
          what the name means. Two or three honest paragraphs will do more than a long history.
        </p>
      </div>
      <div className="unveil relative h-[80svh] overflow-clip bg-studio">
        <Image src="/images/editorial/rail.jpg" alt="Knitwear and coats in neutral tones on a wooden rail" fill sizes="100vw" className="object-cover object-[50%_60%]" />
      </div>
      <div className="wrap py-20 md:py-28">
        <Link href="/shop" className="btn">See the collection</Link>
      </div>
    </>
  );
}
