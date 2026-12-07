"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { articles } from "@/content/articles";
import { categories } from "@/content/site";
import { useSavedArticles } from "@/shared/store/savedArticles";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { Bookmark, Printer, Trash } from "@/shared/components/ui/Icons";

/** Articles saved with "Save for Later". */
export function ResearchInsightsTable() {
  const saved = useSavedArticles((s) => s.saved);
  const remove = useSavedArticles((s) => s.remove);
  const [ready, setReady] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const pendingArticle = articles.find((a) => a.slug === pending);

  useEffect(() => {
    void Promise.resolve(useSavedArticles.persist.rehydrate()).then(() => setReady(true));
  }, []);

  const rows = articles.filter((a) => saved.includes(a.slug));

  if (!ready) return <div className="h-40 rounded-[12px] border border-line bg-canvas" />;

  if (rows.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-[12px] border border-dashed border-line-strong px-6 py-16 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-brand text-surface">
          <Bookmark size={22} />
        </span>
        <h2 className="mt-5 text-[18px] font-semibold">No saved investigations yet</h2>
        <p className="mt-2 max-w-[420px] text-[14px] leading-[1.6] text-ink-70">
          Use “Save for Later” on any investigation and it will appear here for your research.
        </p>
        <Link href="/investigations" className="mt-6 inline-flex h-10 items-center rounded-[8px] bg-brand px-4 text-[14px] font-medium text-surface hover:bg-brand-deep">
          Browse the investigations
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="no-print mb-4 flex justify-end">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex h-10 items-center gap-2 rounded-[8px] border border-line-strong px-4 text-[14px] font-medium hover:bg-hover"
        >
          <Printer size={16} /> Print
        </button>
      </div>
      <div className="overflow-x-auto rounded-[12px] border border-line">
      <table className="w-full min-w-[640px] text-left text-[14px]">
        <thead className="bg-brand text-surface">
          <tr>
            <th className="px-5 py-3 font-semibold">Insights Article Title</th>
            <th className="px-5 py-3 font-semibold">Category</th>
            <th className="px-5 py-3 font-semibold">Published On</th>
            <th className="no-print w-20 px-5 py-3 text-center font-semibold">Delete</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((a) => (
            <tr key={a.slug} className="hover:bg-hover">
              <td className="px-5 py-3.5">
                <Link href={`/investigations/${a.slug}`} className="font-medium text-brand hover:underline">
                  {a.title}
                </Link>
              </td>
              <td className="px-5 py-3.5 text-ink-70">{categories.find((c) => c.no === a.categoryNo)?.title}</td>
              <td className="px-5 py-3.5 font-mono text-[13px] text-ink-70">{a.published}</td>
              <td className="no-print px-5 py-3.5 text-center">
                <button
                  type="button"
                  onClick={() => setPending(a.slug)}
                  aria-label={`Remove ${a.title}`}
                  className="inline-grid h-8 w-8 place-items-center rounded-[8px] text-danger transition-colors duration-150 ease-expo hover:bg-danger-bg active:scale-95"
                >
                  <Trash size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>

      <ConfirmDialog
        open={pending !== null}
        title="Remove saved investigation?"
        description={
          <>
            <strong className="font-semibold text-ink">{pendingArticle?.title}</strong> will be removed from your Research
            Insights. You can save it again from the investigation page.
          </>
        }
        confirmLabel="Remove"
        onCancel={() => setPending(null)}
        onConfirm={() => {
          if (pending) remove(pending);
          setPending(null);
        }}
      />
    </div>
  );
}
