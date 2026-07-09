'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
}

interface ShootingStar {
  id: number;
  delay: number;
}

const NightSky = () => {
  const [stars, setStars] = useState<Star[]>([]);
  const [shootingStars, setShootingStars] = useState<ShootingStar[]>([]);

  useEffect(() => {
    // Generate regular stars
    const newStars: Star[] = [];
    for (let i = 0; i < 100; i++) {
      newStars.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 3 + 2,
      });
    }
    setStars(newStars);

    // Generate shooting stars
    const newShootingStars: ShootingStar[] = [];
    for (let i = 0; i < 5; i++) {
      newShootingStars.push({
        id: i,
        delay: Math.random() * 10,
      });
    }
    setShootingStars(newShootingStars);
  }, []);

  return (
    <div className="night-sky fixed inset-0 overflow-hidden">
      {/* Regular twinkling stars */}
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="star absolute bg-white rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Shooting stars */}
      {shootingStars.map((shootingStar) => (
        <motion.div
          key={shootingStar.id}
          className="shooting-star absolute h-0.5 w-16 rounded-full"
          style={{
            background: 'linear-gradient(90deg, white, transparent)',
            left: '-100px',
            top: `${Math.random() * 50 + 10}%`,
          }}
          animate={{
            x: ['0vw', '120vw'],
            y: [0, 100],
          }}
          transition={{
            duration: 3,
            delay: shootingStar.delay,
            repeat: Infinity,
            repeatDelay: 15,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};

export default NightSky;