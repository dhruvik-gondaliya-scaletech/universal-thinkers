import Image from "next/image";
import type { Article } from "@/content/articles";
import { categories } from "@/content/site";
import { Mark } from "@/shared/components/ui/Icons";

/** Article image, or a branded placeholder until the article's own image is supplied. */
export function ArticleThumb({ article, sizes, compact }: { article: Article; sizes: string; compact?: boolean }) {
  if (article.image) {
    return <Image src={article.image} alt="" fill sizes={sizes} className="object-cover" />;
  }
  const cat = categories.find((c) => c.no === article.categoryNo);
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-brand p-4 text-surface">
      <Mark size={22} className="text-accent" />
      <div className={compact ? "hidden" : ""}>
        <span className="font-mono text-[11px] text-surface/60">0{article.categoryNo}</span>
        <p className="mt-1 text-[13px] font-medium leading-[1.35]">{cat?.title}</p>
      </div>
    </div>
  );
}
