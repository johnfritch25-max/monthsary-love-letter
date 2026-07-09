'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Petal {
  id: number;
  x: number;
  emoji: string;
  duration: number;
  delay: number;
  size: number;
}

const FallingPetals = () => {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [isClient, setIsClient] = useState(false);
  const petalEmojis = ['🌸', '🌺', '🌹', '🌷', '💐', '🏵️'];

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const generatePetals = () => {
      const newPetals: Petal[] = [];
      for (let i = 0; i < 12; i++) { // Reduced from 20 to 12
        newPetals.push({
          id: i,
          x: Math.random() * window.innerWidth,
          emoji: petalEmojis[Math.floor(Math.random() * petalEmojis.length)],
          duration: Math.random() * 4 + 6, // Slower falling
          delay: Math.random() * 6,
          size: Math.random() * 8 + 16, // Slightly smaller
        });
      }
      setPetals(newPetals);
    };

    generatePetals();
    const interval = setInterval(generatePetals, 12000); // Less frequent
    
    return () => clearInterval(interval);
  }, [isClient]);

  if (!isClient) return null;

  return (
    <div className="falling-petals fixed inset-0 pointer-events-none z-10">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute opacity-80"
          style={{
            left: petal.x,
            top: -50,
            fontSize: petal.size,
          }}
          animate={{
            y: window.innerHeight + 100,
            x: petal.x + Math.sin(petal.id) * 100,
            rotate: [0, 360, 720],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {petal.emoji}
        </motion.div>
      ))}
    </div>
  );
};

export default FallingPetals;