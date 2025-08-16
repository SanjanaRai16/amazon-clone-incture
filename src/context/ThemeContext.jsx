import { createContext, useContext, useState, useEffect, useMemo } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    localStorage.setItem("theme", mode);
    document.body.classList.toggle("dark", mode === "dark");
  }, [mode]);

  const value = useMemo(() => ({
    mode,
    toggle: () => setMode(m => (m === "dark" ? "light" : "dark")),
  }), [mode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
