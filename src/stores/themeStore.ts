import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface Theme {
  darkMode: boolean;
  toggleTheme: () => void;
}

export const useThemeStore = create<Theme>()(
  devtools(
    persist(
      (set) => {
        return {
          darkMode: true,
          toggleTheme: () =>
            set((state) => {
              document.documentElement.classList.toggle("dark");
              return {
                darkMode: !state.darkMode,
              };
            }),
        };
      },
      {
        name: "theme-storage",
        onRehydrateStorage: () => (state) => {
          if (state?.darkMode) document.documentElement.classList.add("dark");
        },
      }
    )
  )
);
