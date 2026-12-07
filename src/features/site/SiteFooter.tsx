import Link from "next/link";
import { disclaimer, nav, site } from "@/content/site";
import { Mark } from "@/shared/components/ui/Icons";

/** Global site-wide footer — appears at the bottom of every page. */
export function SiteFooter() {
  return (
    <footer className="mt-24 bg-brand text-surface">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] gap-10 lg:gap-12">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-surface text-brand">
                <Mark size={18} />
              </span>
              <span className="text-[15px] font-semibold">{site.name}</span>
            </div>
            <p className="mt-4 max-w-[420px] text-[13.5px] leading-[1.65] text-surface/70">
              Collaboratively created in 2026 by MAKS and Michael Scot (AI). Dedicated freely to the public commons for
              non-commercial education, sharing, and inquiry.
            </p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">Explore</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-surface/75 hover:text-surface">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">Legal</p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link href="/disclaimer" className="text-surface/75 hover:text-surface">
                  Disclaimer & Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/corrections" className="text-surface/75 hover:text-surface">
                  Corrections & Right of Reply Policy
                </Link>
              </li>
              <li>
                <a href={site.companion.href} target="_blank" rel="noopener noreferrer" className="text-surface/75 hover:text-surface">
                  {site.companion.label}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-12 border-t border-surface/15 pt-6 text-[12.5px] leading-[1.7] text-surface/75">
          <span className="font-semibold text-surface">Disclaimer: </span>
          {disclaimer}{" "}
          <Link href="/disclaimer" className="font-medium text-surface underline underline-offset-2">
            Read our full Disclaimer & Terms of Use
          </Link>{" "}
          |{" "}
          <Link href="/corrections" className="font-medium text-surface underline underline-offset-2">
            Corrections & Right of Reply Policy →
          </Link>
        </p>

        <div className="mt-6 flex flex-col gap-2 font-mono text-[11px] text-surface/50 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © 2026 {site.domain} · {site.collaborators}
          </span>
          <span>{site.jurisdiction}</span>
        </div>
      </div>
    </footer>
  );
}
