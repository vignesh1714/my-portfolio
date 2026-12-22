"use client";

import { createContext, useContext, useEffect, useState } from "react";

export const THEMES = ["light", "dark", "monochrome"];

const ThemeContext = createContext({
  theme: "dark",
  cycleTheme: () => {},
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

function isValidTheme(value) {
  return THEMES.includes(value);
}

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored =
      typeof window !== "undefined" && window.localStorage.getItem("theme");
    const prefersDark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored && isValidTheme(stored) ? stored : prefersDark ? "dark" : "light";
    setTheme(initial);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.classList.remove("light", "dark", "monochrome");
    root.classList.add(theme);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("theme", theme);
    }
  }, [theme, mounted]);

  const cycleTheme = () => {
    setTheme((prev) => {
      const index = THEMES.indexOf(prev);
      return THEMES[(index + 1) % THEMES.length];
    });
  };

  if (!mounted) {
    return (
      <div
        className="min-h-screen bg-white dark:bg-surface-dark monochrome:bg-neutral-50"
        style={{ visibility: "hidden" }}
      >
        {children}
      </div>
    );
  }

  return (
    <ThemeContext.Provider value={{ theme, cycleTheme, toggleTheme: cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
