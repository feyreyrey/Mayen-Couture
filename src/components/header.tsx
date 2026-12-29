"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { nav, site } from "@/lib/site";
import { useBag, useSaved } from "@/lib/store";
import { BagIcon, HeartIcon, MenuIcon, SearchIcon } from "./icons";
import { closePanel, openPanel, Panel } from "./panel";

const iconButton = "relative grid size-11 place-items-center transition-colors hover:text-signal";

function Count({ n }: { n: number }) {
  if (!n) return null;
  return (
    <span className="absolute top-0.5 right-0 grid h-[18px] min-w-[18px] place-items-center rounded-full bg-signal px-1 text-[11px] leading-none font-semibold text-paper">
      {n}
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const bagCount = useBag().reduce((n, l) => n + l.qty, 0);
  const savedCount = useSaved().length;
  const active = nav.find((item) => item.label === open && item.links);

  return (
    <>
      <header
        className="site-header sticky top-0 z-40 h-(--header)"
        data-clear={pathname === "/" && !active ? "" : undefined}
        onMouseLeave={() => setOpen(null)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setOpen(null);
        }}
      >
        <div className="wrap grid h-full grid-cols-[1fr_auto_1fr] items-center">
          <nav aria-label="Main" className="hidden h-full gap-8 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex h-full items-center text-[15px] transition-colors hover:text-signal"
                aria-current={pathname === item.href ? "page" : undefined}
                onMouseEnter={() => setOpen(item.label)}
                onFocus={() => setOpen(item.label)}
                onClick={() => setOpen(null)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            aria-label="Open menu"
            className={`${iconButton} -ml-2.5 lg:hidden`}
            onClick={() => openPanel("menu")}
          >
            <MenuIcon />
          </button>

          <Link
            href="/"
            aria-label={`${site.name} home`}
            className="font-display text-[1.75rem] leading-none tracking-[0.16em] uppercase [margin-right:-0.16em]"
          >
            {site.name}
          </Link>

          <div className="-mr-2.5 flex items-center justify-end">
            <button type="button" aria-label="Search" className={iconButton} onClick={() => openPanel("search")}>
              <SearchIcon />
            </button>
            <Link href="/saved" aria-label={`Saved pieces, ${savedCount}`} className={`${iconButton} max-sm:hidden`}>
              <HeartIcon />
              <Count n={savedCount} />
            </Link>
            <button type="button" aria-label={`Open bag, ${bagCount} items`} className={iconButton} onClick={() => openPanel("bag")}>
              <BagIcon />
              <Count n={bagCount} />
            </button>
          </div>
        </div>

        {active?.links && (
          <div
            key={active.label}
            className="absolute inset-x-0 top-full hidden border-b border-line bg-paper transition-[opacity,translate] duration-300 ease-out-soft lg:block starting:-translate-y-2 starting:opacity-0"
          >
            <div className="wrap flex justify-between gap-10 py-10">
              <ul className="space-y-2">
                {active.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="font-display text-[1.75rem] leading-tight transition-colors hover:text-signal"
                      onClick={() => setOpen(null)}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {active.image && (
                <div className="relative h-72 w-[38%] overflow-hidden bg-studio">
                  <Image src={active.image} alt="" fill sizes="38vw" className="object-cover object-[50%_30%]" />
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      <Panel id="menu" side="left" title="Menu">
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pt-4 pb-10">
          {nav.map((item) => (
            <div key={item.label} className="border-b border-line py-4">
              <Link href={item.href} className="font-display text-3xl" onClick={() => closePanel("menu")}>
                {item.label}
              </Link>
              {item.links && (
                <ul className="mt-2">
                  {item.links.slice(1).map((l) => (
                    <li key={l.label}>
                      <Link href={l.href} className="block py-2 text-mute" onClick={() => closePanel("menu")}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <Link href="/saved" className="mt-4 block py-2" onClick={() => closePanel("menu")}>
            Saved pieces ({savedCount})
          </Link>
          <Link href="/contact" className="block py-2" onClick={() => closePanel("menu")}>Contact</Link>
        </nav>
      </Panel>
    </>
  );
}
