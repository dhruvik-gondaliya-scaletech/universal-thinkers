"use client";

import { useEffect, useState } from "react";
import type { Article } from "@/content/articles";
import { useSavedArticles } from "@/shared/store/savedArticles";
import { ConfirmDialog } from "@/shared/components/ui/ConfirmDialog";
import { Bookmark, Download, Facebook, Printer, XLogo } from "@/shared/components/ui/Icons";

const btn =
  "inline-flex h-8 items-center gap-1.5 rounded-[8px] px-2.5 text-[12.5px] font-medium text-ink-70 transition-colors duration-150 ease-expo hover:bg-hover hover:text-ink disabled:cursor-not-allowed disabled:opacity-40";

/** Save · Print · Share with X · Share with Facebook · Save for Later */
export function ArticleActions({ article }: { article: Article }) {
  const saved = useSavedArticles((s) => s.saved.includes(article.slug));
  const toggle = useSavedArticles((s) => s.toggle);
  const remove = useSavedArticles((s) => s.remove);
  const [confirming, setConfirming] = useState(false);

  useEffect(() => {
    useSavedArticles.persist.rehydrate();
  }, []);

  const share = (target: "x" | "fb") => {
    const u = encodeURIComponent(`${window.location.origin}/investigations/${article.slug}`);
    const href =
      target === "x"
        ? `https://twitter.com/intent/tweet?url=${u}&text=${encodeURIComponent(article.title)}`
        : `https://www.facebook.com/sharer/sharer.php?u=${u}`;
    window.open(href, "_blank", "noopener,noreferrer,width=640,height=560");
  };

  const print = () => {
    if (article.pdf) window.open(article.pdf, "_blank", "noopener");
    else window.print();
  };

  return (
    <div className="no-print -ml-2.5 flex flex-wrap items-center gap-0.5">
      {article.pdf ? (
        <a href={article.pdf} download className={btn}>
          <Download size={15} /> Save
        </a>
      ) : (
        <button type="button" className={btn} disabled title="PDF edition coming soon">
          <Download size={15} /> Save
        </button>
      )}
      <button type="button" className={btn} onClick={print}>
        <Printer size={15} /> Print
      </button>
      <button type="button" className={btn} onClick={() => share("x")}>
        <XLogo size={15} /> Share with X
      </button>
      <button type="button" className={btn} onClick={() => share("fb")}>
        <Facebook size={15} /> Share with Facebook
      </button>
      <button
        type="button"
        onClick={() => (saved ? setConfirming(true) : toggle(article.slug))}
        aria-pressed={saved}
        className={`${btn} ${saved ? "bg-accent/10 text-accent hover:bg-accent/15 hover:text-accent" : ""}`}
      >
        <Bookmark size={15} filled={saved} /> {saved ? "Saved for Later" : "Save for Later"}
      </button>

      <ConfirmDialog
        open={confirming}
        title="Remove from Research Insights?"
        description={
          <>
            <strong className="font-semibold text-ink">{article.title}</strong> will be removed from your saved
            investigations. You can save it again at any time.
          </>
        }
        confirmLabel="Remove"
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          remove(article.slug);
          setConfirming(false);
        }}
      />
    </div>
  );
}
