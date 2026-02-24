import type { WorkConfig, ThemeConfig } from '../types';

export const DEFAULT_WORK_CONFIG: WorkConfig = {
  hourlyRate: 50,
  startTime: '09:00',
  endTime: '18:00',
  workDays: [1, 2, 3, 4, 5], // Monday to Friday
  lunchBreak: {
    start: '12:00',
    end: '13:00'
  },
  holidays: []
};

export const THEMES: ThemeConfig[] = [
  {
    id: 'business',
    name: '商务精英',
    colors: {
      primary: '#1e40af',
      secondary: '#3b82f6',
      background: '#f8fafc',
      text: '#1e293b',
      accent: '#f59e0b'
    },
    animation: 'numbers'
  },
  {
    id: 'cyberpunk',
    name: '赛博朋克',
    colors: {
      primary: '#a855f7',
      secondary: '#ec4899',
      background: '#0f172a',
      text: '#f1f5f9',
      accent: '#06b6d4'
    },
    animation: 'matrix'
  },
  {
    id: 'cute',
    name: '可爱萌系',
    colors: {
      primary: '#ec4899',
      secondary: '#f472b6',
      background: '#fef7ff',
      text: '#831843',
      accent: '#fbbf24'
    },
    animation: 'coins'
  },
  {
    id: 'minimal',
    name: '极简主义',
    colors: {
      primary: '#1f2937',
      secondary: '#6b7280',
      background: '#ffffff',
      text: '#111827',
      accent: '#3b82f6'
    },
    animation: 'progress'
  }
];

export const STORAGE_KEYS = {
  WORK_CONFIG: 'salary-work-config',
  THEME: 'salary-theme',
  IS_BOSS_MODE: 'salary-boss-mode',
  LAST_RESET_DATE: 'salary-last-reset'
};

export const MOTIVATIONAL_QUOTES = [
  '今天的每一分钱，都是你努力的价值体现！',
  '工作时间就是金钱时间，加油打工人！',
  '赚到的不仅是钱，更是对未来的投资！',
  '每一秒都在为你想要的生活买单！',
  '工作的意义不仅在于薪水，更在于成长！',
  '今天的努力，明天会以金钱的形式回报你！',
  '你不是在打工，你是在为自己的梦想添砖加瓦！',
  '钱正在向你滚来，继续坚持！'
];