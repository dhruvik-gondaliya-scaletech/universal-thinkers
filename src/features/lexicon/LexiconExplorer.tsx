"use client";

import { useState } from "react";
import { lexiconPage } from "@/content/site";
import { Search } from "@/shared/components/ui/Icons";

/** Search bar + "Explore by Category". Filters categories and the decoder table by keyword. */
export function LexiconExplorer() {
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const match = (...s: string[]) => !term || s.some((x) => x.toLowerCase().includes(term));
  const cats = lexiconPage.categories.map((c, i) => ({ ...c, no: i + 1 })).filter((c) => match(c.title, c.body));
  const rows = lexiconPage.decoder.filter((r) => match(r.say, r.mean, r.note));

  return (
    <div>
      <label className="flex h-14 items-center gap-3 rounded-[12px] border border-line-strong bg-surface px-5 transition-shadow duration-150 ease-expo focus-within:border-brand/40 focus-within:shadow-[var(--shadow-focus)]">
        <Search size={20} className="text-ink-55" />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search the 360+ term Master Lexicon…"
          className="h-full flex-1 bg-transparent text-[16px] outline-none placeholder:text-ink-55"
          aria-label="Search the lexicon"
        />
        {term && <span className="font-mono text-[12px] text-ink-55">{cats.length + rows.length} matches</span>}
      </label>

      {term && rows.length > 0 && (
        <ul className="mt-4 divide-y divide-line rounded-[12px] border border-line">
          {rows.map((r) => (
            <li key={r.mean} className="px-5 py-3 text-[14px]">
              <span className="font-semibold">{r.mean}</span>
              <span className="text-ink-55"> — {r.say}</span>
            </li>
          ))}
        </ul>
      )}

      <h2 className="mt-14 flex items-center gap-3 text-[23px] md:text-[28px] font-semibold tracking-[-0.02em]">
        <span className="h-[18px] w-[4px] rounded-full bg-accent" aria-hidden />
        {lexiconPage.categoriesTitle}
      </h2>
      {cats.length === 0 ? (
        <p className="mt-6 text-[14.5px] text-ink-55">No categories match “{q}”.</p>
      ) : (
        <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3">
          {cats.map((c) => (
            <li key={c.title} className="flex gap-4 rounded-[12px] border border-line px-5 py-4 transition-colors duration-150 ease-expo hover:bg-hover">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand font-mono text-[12px] text-surface">{c.no}</span>
              <div>
                <h3 className="text-[15px] font-semibold leading-[1.4]">{c.title}</h3>
                <p className="mt-1 text-[13.5px] leading-[1.6] text-ink-70">{c.body}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
