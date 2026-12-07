import Link from "next/link";
import { articles } from "@/content/articles";
import { ArticleThumb } from "./ArticleThumb";

/** Homepage strip that scrolls across, built from the article images. Pauses on hover. */
export function ArticleMarquee() {
  // Repeat the list so the strip is always wider than the viewport, then double it for a seamless loop.
  const base = Array.from({ length: Math.max(2, Math.ceil(8 / articles.length)) }, () => articles).flat();
  const loop = [...base, ...base];
  return (
    <section aria-label="Featured investigations" className="marquee overflow-hidden border-y border-line bg-canvas py-5">
      <div className="marquee-track flex w-max gap-4">
        {loop.map((a, i) => (
          <Link
            key={`${a.slug}-${i}`}
            href={`/investigations/${a.slug}`}
            aria-hidden={i >= base.length}
            tabIndex={i >= base.length ? -1 : undefined}
            className="group relative h-[150px] w-[260px] shrink-0 overflow-hidden rounded-[12px] border border-line bg-surface"
          >
            <ArticleThumb article={a} sizes="260px" compact />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent px-3.5 pb-3 pt-10">
              <p className="line-clamp-2 text-[13px] font-medium leading-[1.35] text-surface">{a.title}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
