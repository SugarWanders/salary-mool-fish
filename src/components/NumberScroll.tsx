import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface NumberScrollProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  style?: React.CSSProperties;
}

export const NumberScroll: React.FC<NumberScrollProps> = ({ 
  value, 
  prefix = '', 
  suffix = '', 
  decimals = 2,
  className = '',
  style = {}
}) => {
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    setDisplayValue(value);
  }, [value]);

  const formatNumber = (num: number) => {
    return num.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  return (
    <motion.div
      className={`font-mono font-bold ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={style}
    >
      <span className="inline-block">{prefix}</span>
      <motion.span
        key={displayValue}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="inline-block min-w-[1ch]"
      >
        {formatNumber(displayValue)}
      </motion.span>
      <span className="inline-block">{suffix}</span>
    </motion.div>
  );
};