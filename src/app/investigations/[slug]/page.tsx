import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticle } from "@/content/articles";
import { categories, home } from "@/content/site";
import { ArticleActions } from "@/features/site/ArticleActions";
import { PageShell } from "@/features/site/PageShell";
import { ReadersNote } from "@/features/site/ReadersNote";
import { Button } from "@/shared/components/ui/Button";
import { ArrowRight, Download } from "@/shared/components/ui/Icons";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/investigations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  return { title: a ? `${a.title} — Universal Thinkers` : "Universal Thinkers", description: a?.excerpt };
}

/** Investigation gateway page: summary, Reader's Note (before TOC), Table of Contents, and the PDF edition. */
export default async function ArticlePage({ params }: PageProps<"/investigations/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const cat = categories.find((c) => c.no === article.categoryNo)!;

  return (
    <PageShell>
      <section className="bg-brand text-surface">
        <div className="rise mx-auto grid max-w-[1200px] grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-12 px-5 md:px-8 pb-14 pt-12">
          <div>
            <Link href={`/investigations#${cat.slug}`} className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent hover:underline">
              ← {cat.no}. {cat.title}
            </Link>
            <h1 className="mt-4 text-[30px] md:text-[40px] font-semibold leading-[1.1] tracking-[-0.03em]">{article.title}</h1>
            <span className="mt-6 block h-[3px] w-16 rounded-full bg-accent" />
            <p className="mt-6 text-[16px] leading-[1.7] text-surface/80">{cat.body}</p>
            <p className="mt-5 text-[13px] text-surface/60">
              Collaborators: MAKS & Michael Scot (AI) | Format: Long-Form Investigation & Unedited Research Transcript (2026)
            </p>
            <p className="mt-1 text-[13px] italic text-surface/60">
              Published On: <span className="font-mono not-italic">{article.published}</span>
            </p>
          </div>
          {article.image && (
            <div className="relative min-h-[220px] overflow-hidden rounded-[16px] md:min-h-[300px]">
              <Image src={article.image} alt="" fill sizes="480px" className="object-cover" preload />
            </div>
          )}
        </div>
      </section>

      <div className="z-30 border-b border-line bg-surface/95 backdrop-blur md:sticky md:top-16">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2 px-5 md:px-8 py-2">
          <ArticleActions article={article} />
          {article.pdf && (
            <Button href={article.pdf} variant="accent" external>
              Read the full investigation (PDF) <ArrowRight size={16} />
            </Button>
          )}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1200px] grid-cols-1 lg:grid-cols-[1fr_340px] gap-10 lg:gap-12 px-5 md:px-8 pt-12">
        <div className="space-y-12">
          <ReadersNote variant="article" />

          <section>
            <h2 className="flex items-center gap-3 text-[21px] md:text-[24px] font-semibold tracking-[-0.02em]">
              <span className="h-[18px] w-[4px] rounded-full bg-accent" aria-hidden />
              Table of Contents
            </h2>
            {article.toc ? (
              <ol className="mt-5 divide-y divide-line rounded-[12px] border border-line">
                {article.toc.map((t, i) => (
                  <li
                    key={i}
                    className={`px-5 py-2.5 text-[14.5px] leading-[1.5] ${
                      t.level === 1 ? "bg-canvas font-semibold text-ink" : t.level === 2 ? "pl-10 text-ink-70" : "pl-16 text-[13.5px] text-ink-55"
                    }`}
                  >
                    {t.title}
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-4 text-[14.5px] text-ink-55">The table of contents will appear here once the full investigation is uploaded.</p>
            )}
          </section>
        </div>

        <aside className="space-y-4">
          <div className="space-y-4 lg:sticky lg:top-[136px]">
            <div className="rounded-[12px] border border-line px-5 py-5">
              <p className="eyebrow">PDF edition</p>
              <p className="mt-2 text-[14px] leading-[1.6] text-ink-70">
                The full investigation, with every source link clickable, is published as a clean PDF.
              </p>
              <div className="mt-4">
                {article.pdf ? (
                  <Button href={article.pdf} variant="brand" external>
                    <Download size={16} /> Open PDF
                  </Button>
                ) : (
                  <span className="inline-flex h-10 items-center rounded-[8px] bg-hover px-4 text-[13px] text-ink-55">PDF coming soon</span>
                )}
              </div>
            </div>
            <div className="rounded-[12px] bg-brand px-5 py-5 text-surface">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{home.lexicon.title}</p>
              <p className="mt-2 text-[14px] leading-[1.6] text-surface/80">{home.lexicon.body}</p>
              <Link href="/lexicon" className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-surface hover:underline">
                Open the Lexicon <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
