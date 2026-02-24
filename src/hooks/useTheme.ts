import { useState, useEffect } from 'react';
import type { ThemeConfig } from '../types';
import { THEMES, STORAGE_KEYS } from '../utils/config';

export const useTheme = () => {
  const [currentTheme, setCurrentTheme] = useState<ThemeConfig>(THEMES[0]);

  useEffect(() => {
    const savedThemeId = localStorage.getItem(STORAGE_KEYS.THEME);
    if (savedThemeId) {
      const theme = THEMES.find(t => t.id === savedThemeId);
      if (theme) {
        setCurrentTheme(theme);
      }
    }
  }, []);

  const changeTheme = (themeId: string) => {
    const theme = THEMES.find(t => t.id === themeId);
    if (theme) {
      setCurrentTheme(theme);
      localStorage.setItem(STORAGE_KEYS.THEME, themeId);
    }
  };

  return {
    currentTheme,
    themes: THEMES,
    changeTheme
  };
};