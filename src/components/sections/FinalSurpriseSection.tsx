'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import confetti from 'canvas-confetti';
import TypewriterText from '../animations/TypewriterText';

const FinalSurpriseSection = () => {
  const [surpriseRevealed, setSurpriseRevealed] = useState(false);
  const [isRevealing, setIsRevealing] = useState(false);

  const surpriseMessage = `❤️ Happy Monthsary! ❤️

Thank you for another beautiful month together.

Thank you for every smile.
Every laugh.
Every memory.
Every hug.
Every late-night conversation.
Every little moment that became special because it was with you.

I hope this is only one chapter of a very long story we'll continue writing together.

I love you endlessly.

❤️`;

  const triggerSurprise = async () => {
    setIsRevealing(true);
    
    // Wait a moment for dramatic effect
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Luxury confetti explosion
    const duration = 4000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 25, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval: NodeJS.Timeout = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 40 * (timeLeft / duration);
      
      // Elegant gold and rose confetti
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#E7C97F', '#F4D03F', '#D4B86A', '#C4B5FD', '#F472B6']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#E7C97F', '#F4D03F', '#D4B86A', '#C4B5FD', '#F472B6']
      });
    }, 300);

    // Heart burst
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#E7C97F', '#F4D03F', '#F472B6', '#C4B5FD']
    });

    // Golden sparkles from corners
    setTimeout(() => {
      confetti({
        particleCount: 150,
        angle: 60,
        spread: 45,
        origin: { x: 0 },
        colors: ['#E7C97F', '#F4D03F', '#D4B86A']
      });
    }, 600);

    setTimeout(() => {
      confetti({
        particleCount: 150,
        angle: 120,
        spread: 45,
        origin: { x: 1 },
        colors: ['#E7C97F', '#F4D03F', '#D4B86A']
      });
    }, 800);

    setSurpriseRevealed(true);
    setIsRevealing(false);
  };

  return (
    <motion.section
      className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden py-20 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-12 text-4xl opacity-15 animate-pulse">🎁</div>
        <div className="absolute top-40 right-16 text-3xl opacity-10 animate-pulse final-delay-1">✨</div>
        <div className="absolute bottom-32 left-20 text-4xl opacity-15 animate-pulse final-delay-2">🌟</div>
        <div className="absolute bottom-20 right-12 text-3xl opacity-10 animate-pulse final-delay-3">💖</div>
      </div>

      <div className="max-w-6xl mx-auto text-center relative z-10">
        {!surpriseRevealed ? (
          // Premium Surprise Reveal Card
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
          >
            {/* Section Title */}
            <motion.div
              className="mb-16"
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
            >
              <h2 className="font-great-vibes text-7xl md:text-8xl text-charcoal-700 mb-4">
                One More Thing...
              </h2>
              <motion.div
                className="text-5xl mb-6"
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity 
                }}
              >
                🎭
              </motion.div>
              <p className="font-cormorant text-xl text-charcoal-500 italic">
                A grand finale awaits
              </p>
            </motion.div>

            {/* Premium Surprise Card */}
            <motion.div
              className="surprise-reveal-card"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Animated Gift Box */}
              <motion.div
                className="surprise-gift-container"
                animate={{
                  y: [0, -12, 0],
                  rotateY: [0, 5, -5, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <motion.div
                  className="surprise-gift-icon"
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  🎁
                </motion.div>
                
                {/* Gift sparkles */}
                {typeof window !== 'undefined' && Array.from({ length: 6 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className={`gift-sparkle gift-sparkle-${i + 1}`}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1, 0],
                      rotate: [0, 180, 360],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: i * 0.3,
                      ease: "easeInOut",
                    }}
                  >
                    ✨
                  </motion.div>
                ))}
              </motion.div>

              <motion.h3
                className="font-great-vibes text-5xl md:text-6xl text-charcoal-700 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                I have a special surprise for you
              </motion.h3>

              <motion.p
                className="font-cormorant text-xl text-charcoal-500 mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                Are you ready for the grand finale?
              </motion.p>

              <motion.button
                className="surprise-reveal-btn"
                onClick={triggerSurprise}
                disabled={isRevealing}
                whileHover={{ scale: 1.05, y: -3 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
              >
                {isRevealing ? (
                  <motion.div
                    className="flex items-center justify-center gap-3"
                    animate={{ opacity: [1, 0.5, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <span className="text-2xl">🎭</span>
                    <span className="font-cormorant text-xl">Preparing your surprise...</span>
                  </motion.div>
                ) : (
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-2xl">🎁</span>
                    <span className="font-cormorant text-xl">Open Your Surprise</span>
                    <span className="text-2xl">🎁</span>
                  </div>
                )}
              </motion.button>
            </motion.div>

            {/* Anticipation Animation */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 opacity-60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 2 }}
            >
              {['🌟', '✨', '💖', '🎉'].map((emoji, index) => (
                <motion.div
                  key={index}
                  className="text-5xl"
                  animate={{
                    y: [0, -15, 0],
                    rotate: [0, 15, -15, 0],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5,
                    ease: "easeInOut",
                  }}
                >
                  {emoji}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ) : (
          // Premium Revealed Surprise
          <motion.div
            className="surprise-revealed-card"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              scale: 1
            }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.div
              className="surprise-message-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="font-cormorant text-2xl md:text-3xl text-charcoal-700 leading-relaxed whitespace-pre-line">
                <TypewriterText text={surpriseMessage} speed={50} />
              </div>
            </motion.div>

            {/* Luxury Celebration Effects */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 25 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-3xl opacity-70"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -250, -500],
                    x: [0, Math.random() * 80 - 40],
                    rotate: [0, 360, 720],
                    opacity: [0.7, 0.4, 0],
                    scale: [1, 1.3, 0.8],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    delay: Math.random() * 4,
                    ease: "easeOut",
                  }}
                >
                  {['❤️', '💕', '💖', '💝', '🌹', '🌸', '✨', '🌟', '💎', '🎊'][Math.floor(Math.random() * 10)]}
                </motion.div>
              ))}
            </div>

            {/* Premium Love Aura */}
            <motion.div
              className="absolute inset-0 pointer-events-none rounded-32"
              animate={{
                boxShadow: [
                  '0 0 0 0 rgba(231, 201, 127, 0.4)',
                  '0 0 0 30px rgba(231, 201, 127, 0.1)',
                  '0 0 0 60px rgba(231, 201, 127, 0)',
                ],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeOut",
              }}
            />
          </motion.div>
        )}

        {/* Bottom ornament */}
        {!surpriseRevealed && (
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 1 }}
          >
            <div className="font-great-vibes text-3xl text-charcoal-500 opacity-60">
              ✦ The best is yet to come ✦
            </div>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
};

export default FinalSurpriseSection;