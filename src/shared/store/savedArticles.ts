import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type SavedState = {
  saved: string[];
  toggle: (slug: string) => void;
  remove: (slug: string) => void;
};

/** "Save for Later" list behind the Research Insights page. Persisted in localStorage. */
export const useSavedArticles = create<SavedState>()(
  persist(
    (set) => ({
      saved: [],
      toggle: (slug) =>
        set((s) => ({ saved: s.saved.includes(slug) ? s.saved.filter((x) => x !== slug) : [...s.saved, slug] })),
      remove: (slug) => set((s) => ({ saved: s.saved.filter((x) => x !== slug) })),
    }),
    { name: "ut:saved-articles", storage: createJSONStorage(() => localStorage), skipHydration: true },
  ),
);
