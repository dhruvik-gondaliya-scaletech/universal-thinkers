import type { Metadata } from "next";
import Link from "next/link";
import { articlesIn } from "@/content/articles";
import { articlesPage, categories, methodology } from "@/content/site";
import { ArticleCard } from "@/features/site/ArticleCard";
import { PageBanner } from "@/features/site/PageBanner";
import { PageShell } from "@/features/site/PageShell";
import { ReadersNote } from "@/features/site/ReadersNote";
import { SectionTitle } from "@/features/site/SectionTitle";
import { ChevronDown } from "@/shared/components/ui/Icons";
import { Reveal } from "@/shared/components/ui/Reveal";

export const metadata: Metadata = { title: "The Investigative Articles — Universal Thinkers" };

export default function InvestigationsPage() {
  return (
    <PageShell>
      <PageBanner eyebrow="The Archive" title={articlesPage.title}>
        <p>{articlesPage.intro}</p>
        <p className="mt-4">
          Want to see how our transparent human–AI process works?{" "}
          <a href="#methodology" className="font-medium text-surface underline decoration-accent decoration-2 underline-offset-4">
            Read our full methodology below: Behind the Screen & The Truth-Teller’s Mirror.
          </a>
        </p>
      </PageBanner>

      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-12 md:pt-16">
        <Reveal>
          <ReadersNote />
        </Reveal>
      </section>

      {/* 8 Archive Categories directory */}
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-20">
        <Reveal>
          <SectionTitle title={articlesPage.categoriesTitle} />
          <nav aria-label="Categories" className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {categories.map((c) => (
              <a
                key={c.slug}
                href={`#${c.slug}`}
                className="group flex items-start gap-3 rounded-[12px] border border-line px-4 py-3.5 transition-colors duration-150 ease-expo hover:border-brand/30 hover:bg-hover"
              >
                <span className="font-mono text-[12px] leading-[20px] text-accent">{c.no}.</span>
                <span className="text-[13.5px] font-medium leading-[1.45] group-hover:text-brand">
                  {c.title}
                  <span className="mt-0.5 block font-mono text-[11px] font-normal text-ink-55">{c.count} Investigations</span>
                </span>
              </a>
            ))}
          </nav>
        </Reveal>

        <div className="mt-14 space-y-14">
          {categories.map((c) => {
            const list = articlesIn(c.no);
            return (
              <Reveal key={c.slug}>
                <section id={c.slug} className="scroll-mt-24">
                  <header className="flex flex-col items-start gap-3 rounded-[12px] bg-brand px-5 py-4 text-surface sm:flex-row sm:items-center sm:justify-between md:px-6">
                    <h2 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.01em] md:text-[20px]">
                      {c.no}. {c.title}
                    </h2>
                    <span className="shrink-0 rounded-full bg-accent px-3 py-1 font-mono text-[12px] font-medium">
                      {c.count} Investigations
                    </span>
                  </header>
                  <p className="mt-4 max-w-[900px] text-[15.5px] italic leading-[1.7] text-ink-70">{c.body}</p>
                  {c.subThemes && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {c.subThemes.map((s) => (
                        <li key={s} className="rounded-full border border-accent/40 bg-accent/5 px-3 py-1 text-[12.5px] font-medium text-ink">
                          {s}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-6 space-y-4">
                    {list.map((a) => (
                      <ArticleCard key={a.slug} article={a} />
                    ))}
                    {list.length < c.count && (
                      <p className="rounded-[12px] border border-dashed border-line-strong px-6 py-4 text-[13.5px] text-ink-55">
                        {list.length === 0 ? `${c.count} investigations` : `${c.count - list.length} more investigations`} in
                        this category will be published here soon.
                      </p>
                    )}
                  </div>
                </section>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Methodology — collapsible tab */}
      <section id="methodology" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 md:px-8 pt-16 md:pt-24">
        <details open className="group overflow-hidden rounded-[16px] border border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-brand px-5 md:px-8 py-6 text-surface [&::-webkit-details-marker]:hidden">
            <span>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">Our methodology</span>
              <span className="mt-1 block text-[21px] md:text-[26px] font-semibold tracking-[-0.02em]">{methodology.title}</span>
            </span>
            <ChevronDown size={22} className="shrink-0 transition-transform duration-300 ease-expo group-open:rotate-180" />
          </summary>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 px-5 md:px-8 py-10">
            {methodology.parts.map((part) => (
              <div key={part.title}>
                <p className="font-mono text-[12px] text-accent">{part.label}</p>
                <h3 className="mt-1 text-[21px] font-semibold tracking-[-0.01em]">{part.title}</h3>
                <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-ink-70">
                  {part.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </details>
        <p className="mt-6 text-[14px] text-ink-55">
          Every investigation links to our{" "}
          <Link href="/lexicon" className="font-medium text-brand hover:underline">
            360+ Term Master Lexicon
          </Link>
          .
        </p>
      </section>
    </PageShell>
  );
}
