import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const getInitial = () => {
    const stored = localStorage.getItem("theme_dark");
    if (stored !== null) return stored === "true";
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  };
  const [isDark, setIsDark] = useState(getInitial);

  useEffect(() => {
    localStorage.setItem("theme_dark", String(isDark));
  }, [isDark]);

  const value = useMemo(() => ({ isDark, toggleTheme: () => setIsDark((d) => !d) }), [isDark]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);
