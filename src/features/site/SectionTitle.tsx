import type { ReactNode } from "react";

/** Section heading on white: black title with an orange marker. */
export function SectionTitle({ title, eyebrow, children }: { title: string; eyebrow?: string; children?: ReactNode }) {
  return (
    <div className="max-w-[780px]">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-2 flex items-start gap-3 text-[24px] md:text-[32px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink">
        <span className="mt-[10px] h-[18px] w-[4px] shrink-0 rounded-full bg-accent" aria-hidden />
        {title}
      </h2>
      {children && <div className="mt-4 space-y-4 pl-[16px] text-[16.5px] leading-[1.7] text-ink-70">{children}</div>}
    </div>
  );
}
