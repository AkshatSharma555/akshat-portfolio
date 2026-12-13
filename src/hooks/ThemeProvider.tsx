import { useLayoutEffect, useState, type ReactNode } from 'react';
import { ThemeContext, type Theme } from './useTheme';

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(
    function initialTheme() {
      try {
        return localStorage.getItem("theme") === "light" ? "light" : "dark";
      } catch {
        return "dark";
      }
    }
  );

  useLayoutEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // Private browsing may restrict storage. Keep the in-memory preference.
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
