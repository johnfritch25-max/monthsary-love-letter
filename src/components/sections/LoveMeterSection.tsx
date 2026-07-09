'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const LoveMeterSection = () => {
  const [loveLevel, setLoveLevel] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [pulseIntensity, setPulseIntensity] = useState(0);

  useEffect(() => {
    // Animate the love meter filling up slowly and dramatically
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setLoveLevel(prev => {
          const newLevel = prev + 2;
          if (newLevel >= 100) {
            clearInterval(interval);
            setTimeout(() => setShowMessage(true), 500);
            return 100;
          }
          return newLevel;
        });
      }, 50);
      
      return () => clearInterval(interval);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Pulse effect based on love level
  useEffect(() => {
    setPulseIntensity(loveLevel / 100);
  }, [loveLevel]);

  return (
    <motion.section
      className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden py-20 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16 left-12 text-4xl opacity-15 animate-pulse">💖</div>
        <div className="absolute top-32 right-16 text-3xl opacity-10 animate-pulse love-meter-delay-1">💕</div>
        <div className="absolute bottom-40 left-20 text-4xl opacity-15 animate-pulse love-meter-delay-2">💗</div>
        <div className="absolute bottom-24 right-12 text-3xl opacity-10 animate-pulse love-meter-delay-3">💝</div>
        
        {/* Love energy waves */}
        <motion.div
          className="absolute inset-0 love-energy-waves"
          style={{
            '--pulse-intensity': pulseIntensity,
          } as React.CSSProperties}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Section Title */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <h2 className="font-great-vibes text-7xl md:text-8xl text-charcoal-700 mb-4">
            Love Meter
          </h2>
          <motion.div
            className="text-5xl mb-6"
            animate={{ 
              scale: [1, 1.2, 1],
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity 
            }}
          >
            💖
          </motion.div>
          <p className="font-cormorant text-xl text-charcoal-500 italic">
            Measuring the infinity of my heart
          </p>
        </motion.div>

        {/* Premium Love Meter Card */}
        <motion.div
          className="love-meter-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1, type: "spring" }}
        >
          {/* Central Heart with Pulse Effect */}
          <motion.div
            className="love-heart-container"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <motion.div
              className="love-heart"
              style={{
                filter: `drop-shadow(0 0 ${pulseIntensity * 20}px rgba(231, 201, 127, 0.6))`,
              }}
            >
              ❤️
            </motion.div>
            
            {/* Heart glow rings */}
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={i}
                className="heart-glow-ring"
                style={{
                  width: `${120 + i * 40}px`,
                  height: `${120 + i * 40}px`,
                }}
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [pulseIntensity * 0.3, pulseIntensity * 0.6, pulseIntensity * 0.3],
                }}
                transition={{
                  duration: 2 + i * 0.5,
                  repeat: Infinity,
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
              />
            ))}
          </motion.div>

          {/* Love Level Title */}
          <motion.h3
            className="font-great-vibes text-5xl md:text-6xl text-charcoal-700 mb-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            Love Level
          </motion.h3>

          {/* Premium Love Meter */}
          <div className="love-meter-container mb-12">
            <div className="love-meter-track">
              <motion.div
                className="love-meter-fill"
                initial={{ width: '0%' }}
                animate={{ width: `${loveLevel}%` }}
                transition={{ 
                  duration: 0.1,
                  ease: "easeOut"
                }}
              >
                <div className="love-meter-glow" />
              </motion.div>
              
              {/* Percentage indicator */}
              <motion.div
                className="love-percentage"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ 
                  scale: loveLevel > 0 ? 1 : 0,
                  opacity: loveLevel > 0 ? 1 : 0,
                  x: `${loveLevel * 4}px`
                }}
                transition={{ duration: 0.3 }}
              >
                {loveLevel}%
              </motion.div>
            </div>

            {/* Large percentage display */}
            <motion.div
              className="love-percentage-large"
              initial={{ scale: 0 }}
              animate={{ scale: loveLevel >= 100 ? 1 : 0 }}
              transition={{ 
                delay: loveLevel >= 100 ? 0.5 : 0,
                type: "spring", 
                stiffness: 200 
              }}
            >
              <span className="font-cormorant text-8xl font-bold bg-gradient-to-r from-charcoal-700 to-charcoal-500 bg-clip-text text-transparent">
                {loveLevel}%
              </span>
            </motion.div>
          </div>

          {/* Love Message */}
          {showMessage && (
            <motion.div
              className="love-message"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <motion.p
                className="font-cormorant text-3xl md:text-4xl text-charcoal-700 mb-6 italic"
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                "My love for you will always stay at 100%"
              </motion.p>
              <p className="font-cormorant text-lg leading-relaxed text-charcoal-500 max-w-3xl mx-auto">
                No matter what happens, my love for you is infinite and unconditional. 
                It doesn't fluctuate or fade - it only grows stronger each day.
              </p>
            </motion.div>
          )}

          {/* Meter Scale */}
          <div className="love-meter-scale">
            {[0, 25, 50, 75, 100].map((value) => (
              <span
                key={value}
                className="font-cormorant text-sm text-charcoal-500"
              >
                {value}%
              </span>
            ))}
          </div>
        </motion.div>

        {/* Floating Hearts Animation */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute text-charcoal-500 opacity-20 love-heart-float love-heart-${i + 1}`}
            animate={{
              y: [0, -40, 0],
              rotate: [0, 15, -15, 0],
              scale: [1, 1.3, 1],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 4 + (i * 0.5),
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          >
            {['💕', '💖', '💗', '💝'][i % 4]}
          </motion.div>
        ))}

        {/* Bottom ornament */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <div className="font-great-vibes text-3xl text-charcoal-500 opacity-60">
            ∞ Love Beyond Measure ∞
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default LoveMeterSection;