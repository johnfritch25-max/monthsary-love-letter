'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import NightSky from '../animations/NightSky';
import FloatingHearts from '../animations/FloatingHearts';

const EndingSection = () => {
  const [showHearts, setShowHearts] = useState(false);
  const [windowHeight, setWindowHeight] = useState(0);

  useEffect(() => {
    setWindowHeight(window.innerHeight);
    const timer = setTimeout(() => {
      setShowHearts(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.section
      className="min-h-screen relative overflow-hidden flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ 
        opacity: 1,
        background: [
          'linear-gradient(180deg, #fdf2f8, #f3e8ff)',
          'linear-gradient(180deg, #1a1a2e, #16213e, #0f3460)',
        ]
      }}
      transition={{ 
        opacity: { duration: 1 },
        background: { duration: 3, delay: 1 }
      }}
    >
      {/* Night Sky Background */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 2 }}
      >
        <NightSky />
      </motion.div>

      {/* Floating Hearts */}
      {showHearts && (
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <FloatingHearts />
        </motion.div>
      )}

      {/* Main Content */}
      <div className="relative z-20 text-center px-8 max-w-4xl mx-auto">
        <motion.h2
          className="text-6xl md:text-8xl font-great-vibes mb-8"
          initial={{ opacity: 0, y: 50 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            color: ['#ec4899', '#ffffff']
          }}
          transition={{ 
            y: { delay: 0.5, duration: 1 },
            opacity: { delay: 0.5, duration: 1 },
            color: { delay: 3, duration: 2 }
          }}
        >
          Thank you for reading until the end.
        </motion.h2>

        <motion.div
          className="mb-12"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
        >
          <motion.div
            className="text-6xl mb-8"
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            💖
          </motion.div>
        </motion.div>

        <motion.p
          className="text-3xl md:text-4xl font-dancing mb-16 leading-relaxed"
          initial={{ opacity: 0, y: 30 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            color: ['#ec4899', '#ffffff']
          }}
          transition={{ 
            y: { delay: 2, duration: 1 },
            opacity: { delay: 2, duration: 1 },
            color: { delay: 4, duration: 2 }
          }}
        >
          I love you more than yesterday,<br />
          but less than tomorrow.
        </motion.p>

        {/* Floating hearts that move upward */}
        {showHearts && windowHeight > 0 && (
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-4xl opacity-80"
                style={{
                  left: `${Math.random() * 100}%`,
                  bottom: '-50px',
                }}
                animate={{
                  y: [0, -windowHeight - 100],
                  x: [0, Math.sin(i) * 100],
                  opacity: [0.8, 0.6, 0],
                  scale: [1, 1.2, 0.8],
                }}
                transition={{
                  duration: Math.random() * 4 + 6,
                  repeat: Infinity,
                  delay: Math.random() * 3,
                  ease: "easeOut",
                }}
              >
                {['❤️', '💕', '💖', '💝', '💗'][Math.floor(Math.random() * 5)]}
              </motion.div>
            ))}
          </div>
        )}

        {/* Final message */}
        <motion.div
          className="mt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 5 }}
        >
          <motion.p
            className="text-xl font-poppins opacity-80"
            animate={{ 
              color: ['#ec4899', '#ffffff']
            }}
            transition={{ 
              color: { delay: 1, duration: 2 }
            }}
          >
            Forever and always, your loving partner ✨
          </motion.p>
        </motion.div>

        {/* Shooting stars occasionally */}
        <motion.div
          className="absolute top-1/4 left-0 w-2 h-0.5 bg-white rounded-full"
          animate={{
            x: ['-100px', '100vw'],
            y: [0, 200],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatDelay: 8,
            ease: "linear",
          }}
        />

        <motion.div
          className="absolute top-1/2 right-0 w-2 h-0.5 bg-white rounded-full"
          animate={{
            x: ['100px', '-100vw'],
            y: [0, 150],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 12,
            delay: 4,
            ease: "linear",
          }}
        />

        {/* Twinkling effect overlay */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default EndingSection;