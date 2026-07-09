'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onLoadingComplete, 800);
          return 100;
        }
        // Use deterministic increment instead of Math.random()
        return prev + 6;
      });
    }, 150);

    return () => clearInterval(timer);
  }, [onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden loading-screen-bg"
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        scale: 1.1,
        filter: 'blur(10px)'
      }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      {/* Soft ambient background effects */}
      <div className="absolute inset-0">
        {/* Floating sparkles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className={`absolute w-1 h-1 bg-gold-300 rounded-full opacity-40 loading-sparkle loading-sparkle-${i + 1}`}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 4 + (i * 0.3),
              repeat: Infinity,
              delay: i * 0.25,
              ease: "easeInOut",
            }}
          />
        ))}

        {/* Soft bokeh lights */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`bokeh-${i}`}
            className={`absolute rounded-full opacity-20 loading-bokeh loading-bokeh-${i + 1}`}
            animate={{
              y: [0, -50, 0],
              x: [0, 20, 0],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 8 + (i * 1),
              repeat: Infinity,
              delay: i * 0.6,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Soft vignette */}
      <div className="absolute inset-0 pointer-events-none loading-vignette" />

      {/* Main loading content */}
      <div className="relative z-10 text-center">
        {/* Soft pulsing heart */}
        <motion.div
          className="text-8xl mb-8 select-none"
          animate={{
            scale: [1, 1.15, 1],
            filter: ['brightness(1)', 'brightness(1.1)', 'brightness(1)'],
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <span className="loading-heart-gradient">
            ❤️
          </span>
        </motion.div>

        {/* Loading text */}
        <motion.h1
          className="font-great-vibes text-4xl md:text-5xl text-charcoal-700 mb-12 px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Preparing something special...
        </motion.h1>

        {/* Elegant progress bar */}
        <motion.div
          className="w-80 max-w-sm mx-auto mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="h-1 rounded-full overflow-hidden loading-progress-bg">
            <motion.div
              className="h-full rounded-full loading-progress-fill"
              style={{ width: `${progress}%` }}
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "easeOut", duration: 0.3 }}
            />
          </div>
        </motion.div>

        {/* Progress percentage */}
        <motion.p
          className="font-cormorant text-charcoal-500 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          {Math.round(progress)}%
        </motion.p>

        {/* Subtle loading message */}
        <motion.p
          className="font-cormorant text-charcoal-500 text-sm mt-8 opacity-60 italic"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 2, duration: 1 }}
        >
          Crafting your experience with love...
        </motion.p>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;