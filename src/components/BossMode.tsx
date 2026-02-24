import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface BossModeProps {
  isActive: boolean;
}

export const BossMode: React.FC<BossModeProps> = ({ isActive }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const fakeWorkContent = [
    {
      title: 'Q4季度财务报表分析',
      content: '根据最新数据显示，公司本季度营收同比增长15.6%，主要来源于新产品线的成功推广...',
      progress: 78
    },
    {
      title: '市场竞品调研报告',
      content: '通过对主要竞争对手的分析，我们发现他们在用户体验方面存在明显不足...',
      progress: 45
    },
    {
      title: '项目进度汇报',
      content: '当前项目已完成第二阶段开发，测试团队正在进行全面的功能测试...',
      progress: 92
    }
  ];

  if (!isActive) return null;

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Windows-like Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <div className="text-sm text-gray-600">
            工作文档 - Microsoft Word
          </div>
          <div className="text-sm text-gray-500">
            {currentTime.toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Document Header */}
      <motion.div
        className="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-3xl font-bold mb-2 text-gray-800">
          2024年度工作总结报告
        </h1>
        <p className="text-gray-600 mb-8">
          部门：技术研发部 | 日期：{currentTime.toLocaleDateString()}
        </p>

        {/* Fake Table of Contents */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">目录</h2>
          <div className="space-y-2 text-gray-600">
            <div>1. 工作概述</div>
            <div>2. 主要成果</div>
            <div>3. 遇到的挑战</div>
            <div>4. 未来规划</div>
          </div>
        </div>

        {/* Fake Content Sections */}
        <div className="space-y-8">
          {fakeWorkContent.map((section, index) => (
            <motion.div
              key={index}
              className="border-l-4 border-blue-500 pl-6"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-2 text-gray-800">
                {section.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {section.content}
              </p>
              
              {/* Progress indicator */}
              <div className="flex items-center space-x-3">
                <span className="text-sm text-gray-500">完成进度:</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <motion.div
                    className="bg-blue-500 h-2 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${section.progress}%` }}
                    transition={{ duration: 1, delay: index * 0.2 }}
                  />
                </div>
                <span className="text-sm text-gray-600">{section.progress}%</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fake Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex justify-between text-sm text-gray-500">
            <div>页码: 1 / 15</div>
            <div>字数: 约 2,345</div>
          </div>
        </div>
      </motion.div>

      {/* Status Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-gray-800 text-white px-4 py-2">
        <div className="flex items-center justify-between text-sm">
          <div>就绪</div>
          <div>第1节，共15节</div>
          <div>中文(中国)</div>
        </div>
      </div>
    </div>
  );
};