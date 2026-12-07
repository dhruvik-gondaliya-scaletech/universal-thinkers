import type { ReactNode } from "react";

/** Blue header band with white text (client's colour direction), orange accent rule. */
export function PageBanner({
  eyebrow,
  title,
  children,
  size = "md",
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  size?: "md" | "lg";
}) {
  return (
    <section className="relative overflow-hidden bg-brand text-surface">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          maskImage: "radial-gradient(ellipse at 20% 0%, black 25%, transparent 70%)",
        }}
      />
      <div className={`rise relative mx-auto max-w-[1200px] px-5 md:px-8 ${size === "lg" ? "pb-14 md:pb-20 pt-16 md:pt-24" : "pb-14 pt-12 md:pt-16"}`}>
        {eyebrow && <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">{eyebrow}</p>}
        <h1
          className={`mt-4 max-w-[920px] font-semibold tracking-[-0.03em] ${
            size === "lg" ? "text-[38px] sm:text-[52px] lg:text-[64px] leading-[1.02]" : "text-[30px] md:text-[44px] leading-[1.08]"
          }`}
        >
          {title}
        </h1>
        <span className="mt-6 block h-[3px] w-16 rounded-full bg-accent" />
        {children && <div className="mt-6 max-w-[780px] text-[17px] leading-[1.7] text-surface/80">{children}</div>}
      </div>
    </section>
  );
}
