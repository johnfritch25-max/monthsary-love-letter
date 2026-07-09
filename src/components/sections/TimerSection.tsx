'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { RELATIONSHIP_DATA } from '@/data/constants';

const TimerSection = () => {
  const [timeElapsed, setTimeElapsed] = useState({
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const relationshipStart = RELATIONSHIP_DATA.startDate;

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const diff = now.getTime() - relationshipStart.getTime();

      const months = Math.floor(diff / (1000 * 60 * 60 * 24 * 30));
      const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeElapsed({ months, days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [relationshipStart]);

  const timeUnits = [
    { label: 'Months', value: timeElapsed.months, icon: '🌙' },
    { label: 'Days', value: timeElapsed.days, icon: '☀️' },
    { label: 'Hours', value: timeElapsed.hours, icon: '⏰' },
    { label: 'Minutes', value: timeElapsed.minutes, icon: '⏱️' },
    { label: 'Seconds', value: timeElapsed.seconds, icon: '✨' },
  ];

  return (
    <motion.section
      className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden py-20 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 text-5xl opacity-15 animate-pulse">💕</div>
        <div className="absolute top-32 right-16 text-4xl opacity-10 animate-pulse timer-delay-1">⭐</div>
        <div className="absolute bottom-40 left-16 text-4xl opacity-15 animate-pulse timer-delay-2">💫</div>
        <div className="absolute bottom-20 right-20 text-5xl opacity-10 animate-pulse timer-delay-3">🌟</div>
        
        {/* Floating time elements */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-charcoal-500 opacity-5 font-cormorant text-lg"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {['∞', '♡', '∞', '♡', '∞', '♡', '∞', '♡'][i]}
          </motion.div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Section Title */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <h2 className="font-great-vibes text-7xl md:text-8xl text-charcoal-700 mb-4">
            We&apos;ve Been Together For
          </h2>
          <p className="font-cormorant text-xl text-charcoal-500 italic">
            Every moment counted, every second treasured
          </p>
        </motion.div>

        {/* Premium Timer Display */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-16">
          {timeUnits.map((unit, index) => (
            <motion.div
              key={unit.label}
              className="timer-card group"
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ 
                delay: 0.5 + index * 0.1, 
                duration: 0.8,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              {/* Icon */}
              <motion.div 
                className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: index * 0.3
                }}
              >
                {unit.icon}
              </motion.div>

              {/* Value */}
              <motion.div
                className="timer-value"
                animate={{ 
                  scale: [1, 1.02, 1],
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  delay: index * 0.2 
                }}
              >
                {unit.value.toString().padStart(2, '0')}
              </motion.div>

              {/* Label */}
              <div className="timer-label">
                {unit.label}
              </div>

              {/* Decorative line */}
              <div className="timer-line" />
            </motion.div>
          ))}
        </div>

        {/* Heart centerpiece */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 1, type: "spring" }}
        >
          <motion.div
            className="text-8xl"
            animate={{
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            💖
          </motion.div>
        </motion.div>

        {/* Romantic message */}
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <p className="font-cormorant text-2xl md:text-3xl leading-relaxed text-charcoal-500 mb-6">
            Every second with you is a treasure, and I can&apos;t wait for countless more moments together.
          </p>
          <motion.div
            className="font-great-vibes text-4xl text-charcoal-700"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Time stops when I&apos;m with you ♡
          </motion.div>
        </motion.div>

        {/* Bottom ornament */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <div className="font-great-vibes text-3xl text-charcoal-500 opacity-60">
            ∞ Forever & Always ∞
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TimerSection;