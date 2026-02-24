import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface CoinProps {
  id: number;
  x: number;
  delay: number;
}

const Coin: React.FC<CoinProps> = ({ id, x, delay }) => (
  <motion.div
    key={id}
    className="absolute text-4xl"
    style={{ left: `${x}%` }}
    initial={{ y: -50, opacity: 0, rotate: 0 }}
    animate={{ 
      y: window.innerHeight + 50, 
      opacity: [0, 1, 1, 0],
      rotate: 360
    }}
    transition={{ 
      duration: 3 + Math.random() * 2,
      delay,
      ease: 'linear'
    }}
  >
    🪙
  </motion.div>
);

interface CoinRainProps {
  active: boolean;
}

export const CoinRain: React.FC<CoinRainProps> = ({ active }) => {
  const [coins, setCoins] = useState<CoinProps[]>([]);

  useEffect(() => {
    if (!active) {
      setCoins([]);
      return;
    }

    const interval = setInterval(() => {
      const newCoin: CoinProps = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100,
        delay: 0
      };
      
      setCoins(prev => [...prev, newCoin]);
    }, 200);

    return () => clearInterval(interval);
  }, [active]);

  useEffect(() => {
    const cleanup = setInterval(() => {
      setCoins(prev => prev.filter(coin => {
        const age = Date.now() - coin.id;
        return age < 5000; // Remove coins after 5 seconds
      }));
    }, 1000);

    return () => clearInterval(cleanup);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      <AnimatePresence>
        {coins.map(coin => (
          <Coin key={coin.id} {...coin} />
        ))}
      </AnimatePresence>
    </div>
  );
};