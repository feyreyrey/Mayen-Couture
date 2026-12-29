import Link from "next/link";
import { footerNav, site } from "@/lib/site";
import { Newsletter } from "./newsletter";

export function Footer() {
  return (
    <footer className="overflow-clip bg-ink text-paper">
      <div className="wrap grid gap-16 pt-20 pb-16 lg:grid-cols-2 lg:pt-28">
        <Newsletter />
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="mb-2 text-paper/60">{group.title}</h2>
              <ul>
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block py-1.5 hover:underline hover:underline-offset-4">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="wrap flex justify-between gap-4 text-sm text-paper/60">
        <p>© {site.name}</p>
        {site.instagram && <a href={site.instagram}>Instagram</a>}
      </div>
      <p aria-hidden className="wordmark-rise -mb-[0.13em] text-center font-display text-[25.5vw] leading-[0.95] whitespace-nowrap uppercase select-none">
        {site.name}
      </p>
    </footer>
  );
}
