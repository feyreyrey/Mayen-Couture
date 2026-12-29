import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { infoPages } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(infoPages).map((page) => ({ page }));

export async function generateMetadata({ params }: PageProps<"/info/[page]">): Promise<Metadata> {
  return { title: infoPages[(await params).page]?.title };
}

export default async function InfoPage({ params }: PageProps<"/info/[page]">) {
  const info = infoPages[(await params).page];
  if (!info) notFound();
  return (
    <div className="wrap min-h-[60svh] py-14 md:py-24">
      <h1 className="font-display text-poster">{info.title}</h1>
      <div className="mt-12 max-w-2xl border-t border-line">
        {info.todo.map((t) => (
          <section key={t} className="border-b border-line py-6">
            <h2 className="text-xl font-medium">{t}</h2>
            <p className="mt-1 text-mute">Details to be confirmed.</p>
          </section>
        ))}
      </div>
    </div>
  );
}
