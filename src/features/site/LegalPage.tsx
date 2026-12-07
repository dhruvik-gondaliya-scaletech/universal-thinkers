import type { LegalSection } from "@/content/legal";
import { PageBanner } from "./PageBanner";
import { PageShell } from "./PageShell";

export function LegalPage({ title, intro, sections, eyebrow }: { title: string; intro?: string; sections: LegalSection[]; eyebrow: string }) {
  return (
    <PageShell>
      <PageBanner eyebrow={eyebrow} title={title}>
        {intro && <p>{intro}</p>}
      </PageBanner>
      <div className="mx-auto max-w-[800px] space-y-9 px-5 md:px-8 pt-14">
        {sections.map((s, i) => (
          <section key={i}>
            {s.heading && (
              <h2 className="flex items-center gap-3 text-[20px] font-semibold tracking-[-0.01em]">
                <span className="h-[16px] w-[4px] rounded-full bg-accent" aria-hidden />
                {s.heading}
              </h2>
            )}
            {s.body.map((b) => (
              <p key={b} className="mt-3 text-[15.5px] leading-[1.75] text-ink-70">
                {b}
              </p>
            ))}
            {s.list && (
              <ol className="mt-3 list-decimal space-y-1.5 pl-6 text-[15.5px] leading-[1.7] text-ink-70 marker:text-accent">
                {s.list.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ol>
            )}
          </section>
        ))}
      </div>
    </PageShell>
  );
}
