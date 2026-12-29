import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const hasDetails = site.email || site.phone;
  return (
    <div className="wrap min-h-[60svh] py-14 md:py-24">
      <h1 className="font-display text-poster">Contact</h1>
      <div className="mt-10 space-y-3 text-xl">
        {site.email && <p><a className="underlined" href={`mailto:${site.email}`}>{site.email}</a></p>}
        {site.phone && <p><a className="underlined" href={`tel:${site.phone}`}>{site.phone}</a></p>}
        {!hasDetails && <p className="text-mute">Contact details are on their way.</p>}
      </div>
    </div>
  );
}
