import type { SearchHistory } from "@/types/searchHistory";
import { v4 as uuidv4 } from "uuid";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface SearchHistoryStore {
  history: SearchHistory[];
  addToHistory: (query: string) => void;
  removeFromHistory: (id: string) => void;
  clearHistory: () => void;
}

export const useSearchHistoryStore = create<SearchHistoryStore>()(
  devtools(
    persist(
      (set) => ({
        history: [],
        addToHistory: (query) =>
          set((state) => {
            const trimmedQuery = query.trim();
            if (
              !trimmedQuery ||
              state.history.some((item) => item.query === trimmedQuery)
            ) {
              return state;
            }
            return {
              history: [
                {
                  id: uuidv4(),
                  query,
                  timestamp: Date.now(),
                },
                ...state.history,
              ],
            };
          }),
        removeFromHistory: (id) =>
          set((state) => ({
            history: state.history.filter((item) => item.id !== id),
          })),
        clearHistory: () => {
          set({ history: [] });
        },
      }),
      {
        name: "search-history",
      }
    )
  )
);
