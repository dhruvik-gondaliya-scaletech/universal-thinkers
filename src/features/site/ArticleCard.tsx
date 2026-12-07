import Link from "next/link";
import type { Article } from "@/content/articles";
import { categories } from "@/content/site";
import { ArticleActions } from "./ArticleActions";
import { ArticleThumb } from "./ArticleThumb";

/** Listing row: image · category · title · excerpt …More · Published On · actions. */
export function ArticleCard({ article, showCategory }: { article: Article; showCategory?: boolean }) {
  const href = `/investigations/${article.slug}`;
  const cat = categories.find((c) => c.no === article.categoryNo);
  return (
    <article className="grid grid-cols-1 sm:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr] overflow-hidden rounded-[12px] border border-line bg-surface transition-shadow duration-300 ease-expo hover:shadow-[0_12px_28px_-18px_rgba(10,10,10,0.3)]">
      <Link href={href} className="relative min-h-[190px] sm:min-h-[200px]" aria-label={article.title} tabIndex={-1}>
        <ArticleThumb article={article} sizes="280px" />
      </Link>
      <div className="flex flex-col px-5 py-5 md:px-6">
        {showCategory && cat && (
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{cat.title}</p>
        )}
        <h3 className="mt-1 text-[18px] font-semibold leading-[1.35] tracking-[-0.01em]">
          <Link href={href} className="hover:text-brand">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 text-[14.5px] leading-[1.65] text-ink-70">
          {article.excerpt}{" "}
          <Link href={href} className="whitespace-nowrap font-medium text-accent hover:underline">
            …More
          </Link>
        </p>
        <p className="mt-3 text-[13px] italic text-ink-55">
          Published On: <span className="font-mono not-italic">{article.published}</span>
        </p>
        <div className="mt-auto border-t border-line pt-2.5">
          <ArticleActions article={article} />
        </div>
      </div>
    </article>
  );
}
