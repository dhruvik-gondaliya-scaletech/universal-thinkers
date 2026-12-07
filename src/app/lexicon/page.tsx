import type { Metadata } from "next";
import { lexiconPage } from "@/content/site";
import { LexiconExplorer } from "@/features/lexicon/LexiconExplorer";
import { PageBanner } from "@/features/site/PageBanner";
import { PageShell } from "@/features/site/PageShell";
import { SectionTitle } from "@/features/site/SectionTitle";
import { Reveal } from "@/shared/components/ui/Reveal";

export const metadata: Metadata = { title: "The Master Lexicon — Universal Thinkers" };

export default function LexiconPage() {
  const L = lexiconPage;
  return (
    <PageShell>
      <PageBanner eyebrow="A Free Public Toolkit" title={L.title}>
        {L.intro.map((p) => (
          <p key={p} className="mt-4 first:mt-0">
            {p}
          </p>
        ))}
      </PageBanner>

      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-12 md:pt-16">
        <Reveal>
          <div className="overflow-hidden rounded-[12px] border border-line">
            <div className="grid grid-cols-1 gap-1 md:grid-cols-[1fr_1.4fr] md:gap-0 bg-brand px-5 py-3.5 md:px-6 text-surface">
              <span className="text-[13px] font-semibold">{L.decoderHead.say}</span>
              <span className="text-[13px] font-semibold">{L.decoderHead.mean}</span>
            </div>
            {L.decoder.map((r, i) => (
              <div key={r.mean} className={`grid grid-cols-1 gap-1 md:grid-cols-[1fr_1.4fr] md:gap-0 items-baseline px-5 py-4 md:px-6 ${i % 2 ? "bg-canvas" : "bg-surface"}`}>
                <span className="text-[15px] text-ink-70">{r.say}</span>
                <span className="text-[15px]">
                  <strong className="font-semibold">{r.mean}</strong> <span className="text-ink-70">({r.note})</span>
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-[900px] text-[16px] leading-[1.7] text-ink-70">{L.afterDecoder}</p>
          <p className="mt-4 text-[20px] font-semibold text-brand">{L.welcome}</p>
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-[1200px] grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-10 px-5 md:px-8 pt-20">
        <Reveal>
          <SectionTitle title={L.toolkit.title}>
            {L.toolkit.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </SectionTitle>
        </Reveal>
        <Reveal delay={80}>
          <div className="rounded-[12px] border border-line border-t-[3px] border-t-accent px-6 py-5">
            <h3 className="text-[17px] font-semibold">{L.howToUse.title}</h3>
            <ul className="mt-3 space-y-3">
              {L.howToUse.items.map((it) => (
                <li key={it.title} className="text-[14px] leading-[1.6] text-ink-70">
                  <strong className="font-semibold text-ink">{it.title}: </strong>
                  {it.body}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-12 md:pt-16">
        <LexiconExplorer />
      </section>

      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-20">
        <Reveal>
          <SectionTitle title={L.xray.title}>
            <p>{L.xray.intro}</p>
          </SectionTitle>
        </Reveal>
        <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {L.xray.layers.map((l, i) => (
            <Reveal key={l.title} delay={(i % 4) * 60}>
              <li className="h-full rounded-[12px] border border-line px-5 py-[18px]">
                <span className="font-mono text-[19px] md:text-[22px] font-medium text-accent">{i + 1}</span>
                <h3 className="mt-2 text-[15px] font-semibold">{l.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink-70">{l.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-12">
          <div className="rounded-[16px] bg-brand px-6 md:px-10 py-9 text-surface">
            <p className="max-w-[900px] text-[19px] leading-[1.6]">{L.xray.closing}</p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{L.xray.signature}</p>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
