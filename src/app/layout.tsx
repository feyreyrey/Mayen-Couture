import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Tenor_Sans } from "next/font/google";
import Link from "next/link";
import { BagPanel } from "@/components/bag-panel";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SearchPanel } from "@/components/search-panel";
import { announcement, site } from "@/lib/site";
import "./globals.css";

const tenor = Tenor_Sans({ variable: "--font-tenor", subsets: ["latin"], weight: "400" });
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: ["/images/editorial/hero-sunset-wave.jpg"] },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${tenor.variable} ${instrument.variable} antialiased`}>
      <body className="font-sans">
        <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-20 bg-ink px-4 py-3 text-paper focus:translate-y-0">
          Skip to content
        </a>
        <p className="bg-ink px-4 py-2 text-center text-sm text-paper">
          {announcement.text}.{" "}
          <Link href={announcement.href} className="underline underline-offset-4">{announcement.cta}</Link>
        </p>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BagPanel />
        <SearchPanel />
      </body>
    </html>
  );
}
