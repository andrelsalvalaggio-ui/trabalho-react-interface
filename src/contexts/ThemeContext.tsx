"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface ThemeContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("darkMode") !== "false",
  );

  useEffect(() => {
    localStorage.setItem("darkMode", String(darkMode));

    const root = document.documentElement;
    const expectedClass = darkMode ? "dark" : "light";
    const oppositeClass = darkMode ? "light" : "dark";

    if (!root.classList.contains(expectedClass) || root.classList.contains(oppositeClass)) {
      root.classList.toggle("dark", darkMode);
      root.classList.toggle("light", !darkMode);
    }
  }, [darkMode]);

  function toggleDarkMode() {
    setDarkMode((prev) => !prev);
  }

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

// The provider and its consumer hook intentionally share this context module.
// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme deve ser usado dentro de ThemeProvider");
  }

  return context;
}