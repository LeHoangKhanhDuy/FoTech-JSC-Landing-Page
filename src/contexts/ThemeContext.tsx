import React, { useLayoutEffect, useState, useCallback, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { ThemeContext, type Theme } from '@/contexts/theme-context';

function readTheme(key: string, fallback: Theme): Theme {
  try {
    const value = localStorage.getItem(key);
    return value === 'light' || value === 'dark' ? value : fallback;
  } catch {
    return fallback;
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isFoHRM = location.pathname.startsWith('/app/fohrm');
  const isFoMed = location.pathname.startsWith('/app/fomed');
  const isFoSales = location.pathname.startsWith('/app/fosales');
  const isLightOnly = isFoMed || isFoSales || /^\/(?:app\/)?webdesign\/?$/i.test(location.pathname);
  const [fotechTheme, setFoTechTheme] = useState(() =>
    readTheme('fotech-theme', readTheme('fotalent-theme', 'light'))
  );
  const [fohrmTheme, setFoHRMTheme] = useState(() => readTheme('fohrm-theme', 'dark'));

  const theme = isFoHRM ? fohrmTheme : isLightOnly ? 'light' : fotechTheme;

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.product = isFoSales ? 'fosales' : isFoMed ? 'fomed' : isFoHRM ? 'fohrm' : 'fotech';
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = `only ${theme}`;
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content', theme === 'dark' ? '#020817' : '#ffffff'
    );

    if (isLightOnly) return;
    try {
      localStorage.setItem(isFoHRM ? 'fohrm-theme' : 'fotech-theme', theme);
    } catch {
      // The in-memory preference still works when browser storage is blocked.
    }
  }, [theme, isFoHRM, isFoMed, isFoSales, isLightOnly]);

  const toggleTheme = useCallback(() => {
    if (isFoHRM) {
      setFoHRMTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    } else if (isLightOnly) {
      return;
    } else {
      setFoTechTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
    }
  }, [isFoHRM, isLightOnly]);

  const setTheme = useCallback(
    (newTheme: Theme) => {
      if (isFoHRM) {
        setFoHRMTheme(newTheme);
      } else if (isLightOnly) {
        return;
      } else {
        setFoTechTheme(newTheme);
      }
    },
    [isFoHRM, isLightOnly]
  );

  const contextValue = useMemo(
    () => ({ theme, isLightOnly, toggleTheme, setTheme }),
    [theme, isLightOnly, toggleTheme, setTheme]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}
