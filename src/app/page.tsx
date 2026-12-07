import { home } from "@/content/site";
import { ArticleMarquee } from "@/features/site/ArticleMarquee";
import { PageBanner } from "@/features/site/PageBanner";
import { PageShell } from "@/features/site/PageShell";
import { ReadersNote } from "@/features/site/ReadersNote";
import { SectionTitle } from "@/features/site/SectionTitle";
import { Button } from "@/shared/components/ui/Button";
import { ArrowRight, Compass, Frame, Globe, Network } from "@/shared/components/ui/Icons";
import { Reveal } from "@/shared/components/ui/Reveal";

const pillarIcons = [Compass, Globe, Frame, Network];

export default function HomePage() {
  const { thinker, partnership, michaelScot, lexicon, research } = home;
  return (
    <PageShell>
      <PageBanner eyebrow={home.welcome} title={home.title} size="lg">
        <p className="text-[19px] md:text-[22px] leading-[1.5] tracking-[-0.01em] text-surface">{home.lede}</p>
        <p className="mt-5">{home.body}</p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Button href="/investigations" variant="accent">
            Explore the Investigations <ArrowRight size={16} />
          </Button>
          <Button href="/lexicon" variant="inverse">
            Open the Master Lexicon
          </Button>
        </div>
        <p className="mt-8 text-[13px] text-surface/60">{home.credit}</p>
      </PageBanner>

      <ArticleMarquee />

      {/* Deep Investigative Research */}
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-16 md:pt-24">
        <Reveal>
          <SectionTitle title={research.title}>
            {research.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </SectionTitle>
        </Reveal>
      </section>

      {/* What is a Universal Thinker? */}
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-16 md:pt-24">
        <Reveal>
          <SectionTitle title={thinker.title}>
            <p>{thinker.body}</p>
            <p className="font-medium text-ink">{thinker.pillarsIntro}</p>
          </SectionTitle>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {thinker.pillars.map((p, i) => {
            const Icon = pillarIcons[i];
            return (
              <Reveal key={p.title} delay={i * 70}>
                <div className="h-full rounded-[12px] border border-line border-t-[3px] border-t-accent bg-surface px-5 py-[18px]">
                  <span className="grid h-10 w-10 place-items-center rounded-[8px] bg-brand text-surface">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.01em]">{p.title}</h3>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-ink-70">{p.body}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Partnership */}
      <section className="mt-24 bg-canvas">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 lg:gap-14 px-5 md:px-8 py-14 md:py-20">
          <Reveal>
            <SectionTitle title={partnership.title}>
              {partnership.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </SectionTitle>
          </Reveal>
          <Reveal delay={100} className="self-center">
            <figure className="rounded-[16px] bg-brand px-5 md:px-8 py-9 text-surface">
              <span className="font-mono text-[44px] leading-none text-accent">“</span>
              <blockquote className="mt-2 text-[21px] font-medium leading-[1.45] tracking-[-0.01em]">
                {partnership.pullQuote}
              </blockquote>
              <figcaption className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-surface/60">
                As Michael himself notes
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Why Michael Scot? */}
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-16 md:pt-24">
        <Reveal>
          <SectionTitle title={michaelScot.title}>
            <p>{michaelScot.body}</p>
            <p className="font-medium text-ink">{michaelScot.intro}</p>
          </SectionTitle>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {michaelScot.reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 80}>
              <div className="h-full rounded-[12px] border border-line px-6 py-6">
                <span className="font-mono text-[12px] text-accent">0{i + 1}</span>
                <h3 className="mt-3 text-[17px] font-semibold">{r.title}</h3>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-ink-70">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Connected to the Master Lexicon */}
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-16 md:pt-24">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] overflow-hidden rounded-[16px] border border-line">
            <div className="px-6 md:px-10 py-10">
              <h2 className="text-[23px] md:text-[28px] font-semibold tracking-[-0.02em]">{lexicon.title}</h2>
              <p className="mt-4 text-[16px] leading-[1.7] text-ink-70">{lexicon.body}</p>
              <div className="mt-7">
                <Button href="/lexicon" variant="brand">
                  Explore the 360+ Term Master Lexicon <ArrowRight size={16} />
                </Button>
              </div>
            </div>
            <div className="flex flex-col justify-center bg-brand px-6 md:px-10 py-10 text-surface">
              <p className="text-[19px] md:text-[22px] font-medium leading-[1.4] tracking-[-0.01em]">{lexicon.signoff}</p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{lexicon.signature}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Reader's Note */}
      <section className="mx-auto max-w-[1200px] px-5 md:px-8 pt-16 md:pt-24">
        <Reveal>
          <ReadersNote />
        </Reveal>
      </section>
    </PageShell>
  );
}
