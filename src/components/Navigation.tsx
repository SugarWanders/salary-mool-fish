import { motion } from 'framer-motion';
import { Settings, Eye, EyeOff, Palette } from 'lucide-react';
import { useBossMode } from '../hooks/useBossMode';
import { useTheme } from '../hooks/useTheme';

interface NavigationProps {
  onOpenSettings: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenSettings }) => {
  const { isBossMode, toggleBossMode } = useBossMode();
  const { currentTheme, themes, changeTheme } = useTheme();

  const handleThemeChange = () => {
    const currentIndex = themes.findIndex(t => t.id === currentTheme.id);
    const nextIndex = (currentIndex + 1) % themes.length;
    changeTheme(themes[nextIndex].id);
  };

  return (
    <div className="fixed top-4 right-4 z-40 flex flex-col space-y-2">
      <motion.button
        onClick={toggleBossMode}
        className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        title={isBossMode ? '退出老板模式' : '老板模式 (ESC)'}
      >
        {isBossMode ? (
          <Eye className="w-5 h-5 text-green-600" />
        ) : (
          <EyeOff className="w-5 h-5 text-gray-600" />
        )}
      </motion.button>

      {!isBossMode && (
        <>
          <motion.button
            onClick={handleThemeChange}
            className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title={`主题: ${currentTheme.name}`}
            style={{ backgroundColor: currentTheme.colors.primary }}
          >
            <Palette className="w-5 h-5 text-white" />
          </motion.button>

          <motion.button
            onClick={onOpenSettings}
            className="p-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-all"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="设置"
          >
            <Settings className="w-5 h-5 text-gray-600" />
          </motion.button>
        </>
      )}
    </div>
  );
};