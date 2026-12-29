import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[70svh] flex-col items-start justify-center gap-8">
      <h1 className="font-display text-poster">This page has sold out</h1>
      <p className="text-lg">Or it never existed. The collection is still here.</p>
      <Link href="/shop" className="btn">Browse everything</Link>
    </div>
  );
}
