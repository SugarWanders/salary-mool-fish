export interface WorkConfig {
  hourlyRate: number;
  startTime: string;
  endTime: string;
  workDays: number[];
  lunchBreak: {
    start: string;
    end: string;
  };
  holidays: string[];
}

export interface EarningsData {
  today: number;
  month: number;
  currentSecond: number;
  workTimeElapsed: number;
}

export interface ThemeConfig {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    text: string;
    accent: string;
  };
  animation: 'coins' | 'numbers' | 'progress' | 'matrix';
}

export interface GameState {
  isPlaying: boolean;
  score: number;
  game: 'snake' | 'tetris' | null;
}