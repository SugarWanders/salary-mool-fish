import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, X, DollarSign, Clock, Calendar } from 'lucide-react';
import { useEarnings } from '../hooks/useEarnings';
import { useTheme } from '../hooks/useTheme';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({ isOpen, onClose }) => {
  const { config, saveConfig } = useEarnings();
  const { currentTheme, changeTheme } = useTheme();
  
  const [localConfig, setLocalConfig] = useState(config);
  const [activeTab, setActiveTab] = useState<'salary' | 'schedule' | 'theme'>('salary');

  const workDayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  const handleSave = () => {
    saveConfig(localConfig);
    onClose();
  };

  const toggleWorkDay = (day: number) => {
    setLocalConfig(prev => ({
      ...prev,
      workDays: prev.workDays.includes(day)
        ? prev.workDays.filter(d => d !== day)
        : [...prev.workDays, day]
    }));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center">
              <Settings className="mr-2 text-blue-600" />
              <h2 className="text-2xl font-bold">设置</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex space-x-4 mb-6 border-b">
            {[
              { id: 'salary', label: '薪资设置', icon: DollarSign },
              { id: 'schedule', label: '工作时间', icon: Clock },
              { id: 'theme', label: '主题外观', icon: Calendar }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center px-4 py-2 border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent hover:text-gray-600'
                }`}
              >
                <tab.icon className="w-4 h-4 mr-2" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="min-h-[400px]">
            {activeTab === 'salary' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium mb-2">时薪 (元/小时)</label>
                  <input
                    type="number"
                    value={localConfig.hourlyRate}
                    onChange={(e) => setLocalConfig(prev => ({ ...prev, hourlyRate: parseFloat(e.target.value) || 0 }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                    step="0.01"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">年薪换算 (可选)</label>
                  <input
                    type="number"
                    placeholder="输入年薪自动换算时薪"
                    onChange={(e) => {
                      const annual = parseFloat(e.target.value);
                      if (annual > 0) {
                        // 假设一年工作250天，每天8小时
                        const calculatedHourly = annual / (250 * 8);
                        setLocalConfig(prev => ({ ...prev, hourlyRate: calculatedHourly }));
                      }
                    }}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                    step="1000"
                  />
                </div>
              </motion.div>
            )}

            {activeTab === 'schedule' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">上班时间</label>
                    <input
                      type="time"
                      value={localConfig.startTime}
                      onChange={(e) => setLocalConfig(prev => ({ ...prev, startTime: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">下班时间</label>
                    <input
                      type="time"
                      value={localConfig.endTime}
                      onChange={(e) => setLocalConfig(prev => ({ ...prev, endTime: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">午休开始</label>
                    <input
                      type="time"
                      value={localConfig.lunchBreak.start}
                      onChange={(e) => setLocalConfig(prev => ({ 
                        ...prev, 
                        lunchBreak: { ...prev.lunchBreak, start: e.target.value }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">午休结束</label>
                    <input
                      type="time"
                      value={localConfig.lunchBreak.end}
                      onChange={(e) => setLocalConfig(prev => ({ 
                        ...prev, 
                        lunchBreak: { ...prev.lunchBreak, end: e.target.value }
                      }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">工作日</label>
                  <div className="grid grid-cols-7 gap-2">
                    {workDayNames.map((day, index) => (
                      <button
                        key={index}
                        onClick={() => toggleWorkDay(index)}
                        className={`p-2 rounded-lg border transition-colors ${
                          localConfig.workDays.includes(index)
                            ? 'bg-blue-500 text-white border-blue-500'
                            : 'bg-white text-gray-700 border-gray-300 hover:border-gray-400'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'theme' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-sm font-medium mb-4">选择主题</label>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { id: 'business', name: '商务精英', desc: '专业稳重的商务风格' },
                      { id: 'cyberpunk', name: '赛博朋克', desc: '未来科技感的炫酷风格' },
                      { id: 'cute', name: '可爱萌系', desc: '轻松愉快的萌系风格' },
                      { id: 'minimal', name: '极简主义', desc: '简洁优雅的极简风格' }
                    ].map(theme => (
                      <button
                        key={theme.id}
                        onClick={() => changeTheme(theme.id)}
                        className={`p-4 rounded-lg border-2 text-left transition-all ${
                          currentTheme.id === theme.id
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <h3 className="font-semibold mb-1">{theme.name}</h3>
                        <p className="text-sm text-gray-600">{theme.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 mt-6 pt-6 border-t">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              取消
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              保存设置
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};