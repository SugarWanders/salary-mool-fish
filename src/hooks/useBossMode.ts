import { useState, useEffect } from 'react';
import { STORAGE_KEYS } from '../utils/config';

export const useBossMode = () => {
  const [isBossMode, setIsBossMode] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem(STORAGE_KEYS.IS_BOSS_MODE);
    if (savedMode) {
      setIsBossMode(JSON.parse(savedMode));
    }

    // 监听键盘事件
    const handleKeyPress = (e: KeyboardEvent) => {
      // ESC键快速切换老板模式
      if (e.key === 'Escape') {
        toggleBossMode();
      }
      // Ctrl+B 快速切换
      if (e.ctrlKey && e.key === 'b') {
        e.preventDefault();
        toggleBossMode();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  const toggleBossMode = () => {
    const newMode = !isBossMode;
    setIsBossMode(newMode);
    localStorage.setItem(STORAGE_KEYS.IS_BOSS_MODE, JSON.stringify(newMode));
  };

  return {
    isBossMode,
    toggleBossMode
  };
};