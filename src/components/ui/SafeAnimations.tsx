'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface SafeFloatingElementsProps {
  count: number;
  emojis: string[];
  className?: string;
}

export const SafeFloatingElements: React.FC<SafeFloatingElementsProps> = ({ 
  count, 
  emojis, 
  className = '' 
}) => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  // Create deterministic positions based on index
  const getPosition = (index: number) => ({
    left: `${(index * 17 + 10) % 90}%`,
    top: `${(index * 23 + 15) % 80}%`,
  });

  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className={`absolute pointer-events-none ${className}`}
          style={getPosition(i)}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, -10, 0],
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 4 + (i * 0.5),
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        >
          {emojis[i % emojis.length]}
        </motion.div>
      ))}
    </>
  );
};

export default SafeFloatingElements;