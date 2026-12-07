import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "inverse" | "brand" | "accent";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-surface hover:bg-ink/85",
  secondary: "bg-surface text-ink border border-line-strong hover:bg-hover",
  ghost: "text-ink hover:bg-hover",
  inverse: "bg-surface text-ink hover:bg-hover",
  brand: "bg-brand text-surface hover:bg-brand-deep",
  accent: "bg-accent text-surface hover:bg-accent/90",
};

export function Button({
  href,
  children,
  variant = "primary",
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
}) {
  const cls = `inline-flex h-10 items-center gap-2 rounded-[8px] px-4 text-[14px] font-medium transition-[background-color,transform] duration-150 ease-expo active:scale-[0.98] ${styles[variant]}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
