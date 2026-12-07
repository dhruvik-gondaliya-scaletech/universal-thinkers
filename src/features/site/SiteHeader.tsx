"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { ArrowUpRight, Mark } from "@/shared/components/ui/Icons";

const isActive = (href: string, pathname: string) =>
  !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href));

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Lock page scroll and allow Esc while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
    <header className="sticky top-0 z-40 h-16 border-b border-line bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Universal Thinkers home" onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-brand text-surface">
            <Mark size={18} />
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.01em]">{site.name}</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = isActive(item.href, pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-[8px] px-3 py-2 text-[14px] transition-colors duration-150 ease-expo hover:bg-hover ${
                  active ? "font-medium text-brand" : "text-ink-70 hover:text-ink"
                }`}
              >
                {item.label}
                {active && <span className="absolute inset-x-3 -bottom-[13px] h-[2px] rounded-full bg-accent" />}
              </Link>
            );
          })}
        </nav>

        <a
          href={site.companion.href}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden h-10 items-center gap-1.5 rounded-[8px] px-3 text-[14px] font-medium text-ink transition-colors duration-150 ease-expo hover:bg-hover lg:inline-flex"
        >
          {site.companion.label} <ArrowUpRight size={16} />
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-[8px] transition-colors duration-150 ease-expo hover:bg-hover active:scale-95 lg:hidden"
        >
          <span className="relative block h-3.5 w-5" aria-hidden>
            <span className={`absolute left-0 h-[1.5px] w-5 rounded-full bg-ink transition-all duration-300 ease-expo ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-[1.5px] w-5 rounded-full bg-ink transition-opacity duration-150 ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-[1.5px] w-5 rounded-full bg-ink transition-all duration-300 ease-expo ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>
    </header>

      {/* Mobile menu (outside <header>: its backdrop-filter would otherwise contain this fixed layer) */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-16 bottom-0 z-40 bg-ink/30 transition-opacity duration-300 ease-expo lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      >
        <nav
          aria-label="Mobile"
          onClick={(e) => e.stopPropagation()}
          className={`border-b border-line bg-surface px-5 pb-6 pt-3 transition-transform duration-300 ease-expo ${
            open ? "translate-y-0" : "-translate-y-3"
          }`}
        >
          <ul className="divide-y divide-line">
            {nav.map((item) => {
              const active = isActive(item.href, pathname);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between py-3.5 text-[16px] ${active ? "font-semibold text-brand" : "text-ink"}`}
                  >
                    {item.label}
                    {active && <span className="h-2 w-2 rounded-full bg-accent" />}
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={site.companion.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={open ? 0 : -1}
            className="mt-4 flex h-11 items-center justify-center gap-1.5 rounded-[8px] bg-brand text-[14px] font-medium text-surface active:scale-[0.98]"
          >
            Visit {site.companion.label} <ArrowUpRight size={16} />
          </a>
        </nav>
      </div>
    </>
  );
}
