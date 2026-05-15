'use client';

import { useEffect } from 'react';
import { useTheme as useNextTheme } from 'next-themes';
import { useThemeStore } from '@/store/themeStore';

export default function useTheme() {
  const { theme, setTheme, toggleTheme } = useThemeStore();
  const { theme: currentTheme, setTheme: setNextTheme } = useNextTheme();

  useEffect(() => {
    if (!currentTheme) return;
    if (currentTheme === 'dark' || currentTheme === 'light') {
      setTheme(currentTheme);
    }
  }, [currentTheme, setTheme]);

  const handleToggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    setNextTheme(next);
  };

  return {
    theme,
    toggleTheme: handleToggle
  };
}
