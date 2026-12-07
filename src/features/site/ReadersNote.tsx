import { readersNote } from "@/content/site";
import { Shield } from "@/shared/components/ui/Icons";

/** "Reader's Note" callout. `variant="article"` uses the per-investigation wording. */
export function ReadersNote({ variant = "site" }: { variant?: "site" | "article" }) {
  const title = variant === "article" ? readersNote.articleTitle : readersNote.title;
  return (
    <aside className="overflow-hidden rounded-[12px] border border-line">
      <div className="flex items-center gap-2 bg-brand px-5 py-[13px] md:px-6 text-surface">
        <Shield size={18} className="text-accent" />
        <h3 className="text-[16px] font-semibold">{title}</h3>
      </div>
      <ul className="divide-y divide-line bg-surface">
        {readersNote.items.map((n) => (
          <li key={n.title} className="flex gap-4 px-5 py-4 md:px-6">
            <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
            <p className="text-[14.5px] leading-[1.65] text-ink-70">
              <strong className="font-semibold text-ink">{n.title}: </strong>
              {variant === "article" && n.articleBody ? n.articleBody : n.body}
            </p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
