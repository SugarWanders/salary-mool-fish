import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DollarSign, Calendar, Clock, TrendingUp, Sparkles } from 'lucide-react';
import { NumberScroll } from './NumberScroll';
import { CoinRain } from './CoinRain';
import { ProgressBar } from './ProgressBar';
import { useEarnings } from '../hooks/useEarnings';
import { useTheme } from '../hooks/useTheme';
import { MOTIVATIONAL_QUOTES } from '../utils/config';
import MatrixRain from './MatrixRain';

export const MainDisplay: React.FC = () => {
  const { earnings, isWorkTime, config } = useEarnings();
  const { currentTheme } = useTheme();
  const [quote, setQuote] = useState('');

  useEffect(() => {
    const randomQuote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
    setQuote(randomQuote);
    
    const interval = setInterval(() => {
      const newQuote = MOTIVATIONAL_QUOTES[Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length)];
      setQuote(newQuote);
    }, 30000); // Change quote every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const workHours = 8; // Default 8 hours work day
  const targetDailyEarnings = config.hourlyRate * workHours;

  const renderAnimation = () => {
    switch (currentTheme.animation) {
      case 'coins':
        return <CoinRain active={isWorkTime()} />;
      case 'matrix':
        return <MatrixRain />;
      default:
        return null;
    }
  };

  return (
    <div 
      className="min-h-screen p-8 transition-all duration-500 relative overflow-hidden"
      style={{ 
        backgroundColor: currentTheme.colors.background,
        color: currentTheme.colors.text,
        backgroundImage: currentTheme.id === 'cyberpunk' 
          ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)'
          : currentTheme.id === 'cute'
          ? 'linear-gradient(135deg, #fef7ff 0%, #fce7f3 100%)'
          : currentTheme.id === 'business'
          ? 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
          : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
      }}
    >
      {renderAnimation()}

      <motion.div
        className="max-w-6xl mx-auto relative z-10"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Theme Indicator */}
        <motion.div 
          className="absolute top-0 left-0 text-sm font-medium px-3 py-1 rounded-full"
          style={{ 
            backgroundColor: currentTheme.colors.primary + '20',
            color: currentTheme.colors.primary,
            border: `1px solid ${currentTheme.colors.primary}40`
          }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Sparkles className="inline w-4 h-4 mr-1" />
          {currentTheme.name}
        </motion.div>

        {/* Header */}
        <motion.div 
          className="text-center mb-12"
          initial={{ y: -20 }}
          animate={{ y: 0 }}
        >
          <h1 
            className="text-6xl font-bold mb-4"
            style={{ 
              color: currentTheme.colors.primary,
              textShadow: currentTheme.id === 'cyberpunk' ? '0 0 20px currentColor' : 'none'
            }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={currentTheme.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
              >
                💰 带薪摸鱼 💰
              </motion.span>
            </AnimatePresence>
          </h1>
          <motion.p 
            className="text-xl opacity-80 italic mb-2"
            key={quote}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ duration: 1 }}
          >
            {quote}
          </motion.p>
          <motion.div
            className="text-sm opacity-60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.5 }}
          >
            时薪: ¥{config.hourlyRate.toFixed(2)} | 工作时间: {config.startTime} - {config.endTime}
          </motion.div>
        </motion.div>

        {/* Status Badge */}
        <div className="flex justify-center mb-8">
          <motion.div
            className="px-8 py-4 rounded-full font-bold text-xl shadow-lg"
            style={{ 
              backgroundColor: isWorkTime() ? currentTheme.colors.accent : '#6b7280',
              color: '#ffffff',
              boxShadow: currentTheme.id === 'cyberpunk' && isWorkTime() 
                ? `0 0 30px ${currentTheme.colors.accent}` 
                : '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
            }}
            animate={{ 
              scale: isWorkTime() ? [1, 1.05, 1] : 1,
            }}
            transition={{ 
              scale: { repeat: Infinity, duration: 2 },
            }}
          >
            <motion.span
              className="flex items-center"
              animate={{ opacity: [1, 0.8, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              {isWorkTime() ? '🔥 正在赚钱中...' : '😴 非工作时间'}
            </motion.span>
          </motion.div>
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Today's Earnings */}
          <motion.div
            className="rounded-2xl p-8 shadow-xl backdrop-blur-sm border"
            style={{ 
              backgroundColor: currentTheme.colors.secondary + '15',
              borderColor: currentTheme.colors.primary + '30',
              backdropFilter: 'blur(10px)'
            }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: currentTheme.id === 'cyberpunk' 
                ? `0 0 30px ${currentTheme.colors.secondary}40` 
                : '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center mb-4">
              <motion.div
                animate={{ rotate: isWorkTime() ? [0, 10, -10, 0] : 0 }}
                transition={{ duration: 2, repeat: isWorkTime() ? Infinity : 0 }}
              >
                <DollarSign className="mr-3" style={{ color: currentTheme.colors.primary }} />
              </motion.div>
              <h2 className="text-2xl font-bold">今日收入</h2>
            </div>
            <NumberScroll
              value={earnings.today}
              prefix="¥"
              className="text-5xl font-bold"
              style={{ 
                color: currentTheme.colors.primary,
                textShadow: currentTheme.id === 'cyberpunk' ? '0 0 15px currentColor' : 'none'
              }}
            />
            <div className="mt-4 text-sm opacity-70">
              每秒收入: ¥{earnings.currentSecond.toFixed(4)}
            </div>
          </motion.div>

          {/* Monthly Earnings */}
          <motion.div
            className="rounded-2xl p-8 shadow-xl backdrop-blur-sm border"
            style={{ 
              backgroundColor: currentTheme.colors.accent + '15',
              borderColor: currentTheme.colors.accent + '30',
              backdropFilter: 'blur(10px)'
            }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: currentTheme.id === 'cyberpunk' 
                ? `0 0 30px ${currentTheme.colors.accent}40` 
                : '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center mb-4">
              <Calendar className="mr-3" style={{ color: currentTheme.colors.primary }} />
              <h2 className="text-2xl font-bold">本月累计</h2>
            </div>
            <NumberScroll
              value={earnings.month}
              prefix="¥"
              className="text-5xl font-bold"
              style={{ 
                color: currentTheme.colors.primary,
                textShadow: currentTheme.id === 'cyberpunk' ? '0 0 15px currentColor' : 'none'
              }}
            />
            <motion.div 
              className="mt-4 text-sm opacity-70"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              📈 稳步增长中...
            </motion.div>
          </motion.div>

          {/* Work Time */}
          <motion.div
            className="rounded-2xl p-8 shadow-xl backdrop-blur-sm border"
            style={{ 
              backgroundColor: currentTheme.colors.background + '80',
              borderColor: currentTheme.colors.primary + '20',
              backdropFilter: 'blur(10px)'
            }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: currentTheme.id === 'cyberpunk' 
                ? `0 0 30px ${currentTheme.colors.primary}20` 
                : '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center mb-4">
              <motion.div
                animate={{ rotate: isWorkTime() ? 360 : 0 }}
                transition={{ duration: 60, repeat: isWorkTime() ? Infinity : 0, ease: "linear" }}
              >
                <Clock className="mr-3" style={{ color: currentTheme.colors.primary }} />
              </motion.div>
              <h2 className="text-2xl font-bold">工作时长</h2>
            </div>
            <div className="text-5xl font-bold" style={{ color: currentTheme.colors.primary }}>
              {Math.floor(earnings.workTimeElapsed / 3600)}h {Math.floor((earnings.workTimeElapsed % 3600) / 60)}m
            </div>
            <div className="mt-4 text-sm opacity-70">
              {isWorkTime() ? '⏱️ 计时中...' : '⏸️ 已暂停'}
            </div>
          </motion.div>

          {/* Progress */}
          <motion.div
            className="rounded-2xl p-8 shadow-xl backdrop-blur-sm border"
            style={{ 
              backgroundColor: currentTheme.colors.background + '80',
              borderColor: currentTheme.colors.primary + '20',
              backdropFilter: 'blur(10px)'
            }}
            whileHover={{ 
              scale: 1.02,
              boxShadow: currentTheme.id === 'cyberpunk' 
                ? `0 0 30px ${currentTheme.colors.primary}20` 
                : '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
            }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center mb-4">
              <TrendingUp className="mr-3" style={{ color: currentTheme.colors.primary }} />
              <h2 className="text-2xl font-bold">今日进度</h2>
            </div>
            <ProgressBar 
              value={earnings.today} 
              max={targetDailyEarnings}
              color={currentTheme.colors.primary}
              height="h-8"
            />
            <div className="mt-2 text-sm opacity-70">
              目标: ¥{targetDailyEarnings.toFixed(2)} | 
              完成度: {Math.min((earnings.today / targetDailyEarnings) * 100, 100).toFixed(1)}%
            </div>
          </motion.div>
        </div>

        {/* Motivational Footer */}
        <motion.div 
          className="text-center mt-12 p-6 rounded-xl"
          style={{ 
            backgroundColor: currentTheme.colors.primary + '10',
            border: `1px solid ${currentTheme.colors.primary}20`
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <motion.div
            className="text-lg font-medium"
            style={{ color: currentTheme.colors.primary }}
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💪 每一分钱都是你努力的价值体现！继续加油！
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};