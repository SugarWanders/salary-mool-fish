import { useState, useEffect, useCallback } from 'react';
import type { WorkConfig, EarningsData } from '../types';
import { DEFAULT_WORK_CONFIG, STORAGE_KEYS } from '../utils/config';

export const useEarnings = () => {
  const [config, setConfig] = useState<WorkConfig>(DEFAULT_WORK_CONFIG);
  const [earnings, setEarnings] = useState<EarningsData>({
    today: 0,
    month: 0,
    currentSecond: 0,
    workTimeElapsed: 0
  });

  // 加载配置
  useEffect(() => {
    const savedConfig = localStorage.getItem(STORAGE_KEYS.WORK_CONFIG);
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig));
    }

    // 检查是否需要重置月度数据
    const lastReset = localStorage.getItem(STORAGE_KEYS.LAST_RESET_DATE);
    const currentDate = new Date();
    if (!lastReset || new Date(lastReset).getMonth() !== currentDate.getMonth()) {
      localStorage.setItem(STORAGE_KEYS.LAST_RESET_DATE, currentDate.toISOString());
      setEarnings(prev => ({ ...prev, month: 0 }));
    }
  }, []);

  // 保存配置
  const saveConfig = useCallback((newConfig: WorkConfig) => {
    setConfig(newConfig);
    localStorage.setItem(STORAGE_KEYS.WORK_CONFIG, JSON.stringify(newConfig));
  }, []);

  // 检查是否是工作时间
  const isWorkTime = useCallback(() => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    // 检查是否是工作日
    if (!config.workDays.includes(dayOfWeek)) {
      return false;
    }

    // 检查是否是节假日
    const today = now.toISOString().split('T')[0];
    if (config.holidays.includes(today)) {
      return false;
    }

    // 解析工作时间
    const [startHour, startMin] = config.startTime.split(':').map(Number);
    const [endHour, endMin] = config.endTime.split(':').map(Number);
    const [lunchStartHour, lunchStartMin] = config.lunchBreak.start.split(':').map(Number);
    const [lunchEndHour, lunchEndMin] = config.lunchBreak.end.split(':').map(Number);

    const workStart = startHour * 60 + startMin;
    const workEnd = endHour * 60 + endMin;
    const lunchStart = lunchStartHour * 60 + lunchStartMin;
    const lunchEnd = lunchEndHour * 60 + lunchEndMin;

    // 检查是否在工作时间内且不在午休时间
    return currentTime >= workStart && 
           currentTime <= workEnd && 
           (currentTime < lunchStart || currentTime > lunchEnd);
  }, [config]);

  // 计算收入
  useEffect(() => {
    if (!isWorkTime()) {
      return;
    }

    const interval = setInterval(() => {
      const now = new Date();
      const hourlyRate = config.hourlyRate;
      const secondRate = hourlyRate / 3600;

      setEarnings(prev => {
        const newCurrentSecond = secondRate;
        const newWorkTimeElapsed = prev.workTimeElapsed + 1;
        const newToday = prev.today + newCurrentSecond;
        const newMonth = prev.month + newCurrentSecond;

        return {
          today: newToday,
          month: newMonth,
          currentSecond: newCurrentSecond,
          workTimeElapsed: newWorkTimeElapsed
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [config, isWorkTime]);

  return {
    config,
    earnings,
    saveConfig,
    isWorkTime
  };
};