import React, { useEffect, useLayoutEffect, useState, useCallback, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { ThemeContext, type Theme } from '@/contexts/theme-context';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isFoHRM = location.pathname.startsWith('/app/fohrm');
  const isFoMed = location.pathname.startsWith('/app/fomed');
  const isFoSales = location.pathname.startsWith('/app/fosales');
  const isLightOnly = isFoMed || isFoSales || /^\/(?:app\/)?webdesign\/?$/i.test(location.pathname);
  const [fotechTheme, setFoTechTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const stored =
        localStorage.getItem('fotech-theme') || localStorage.getItem('fotalent-theme');
      return stored === 'dark' ? 'dark' : 'light';
    }
    return 'light';
  });

  const [fohrmTheme, setFoHRMTheme] = useState<Theme>('dark');
  useEffect(() => {
    try {
      localStorage.removeItem('fohrm-theme');
      localStorage.removeItem('fomed-theme');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const theme = isFoHRM ? fohrmTheme : isLightOnly ? 'light' : fotechTheme;

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.product = isFoSales ? 'fosales' : isFoMed ? 'fomed' : isFoHRM ? 'fohrm' : 'fotech';
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = theme;

    if (!isFoHRM && !isLightOnly) {
      localStorage.setItem('fotech-theme', theme);
      localStorage.setItem('fotalent-theme', theme);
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
