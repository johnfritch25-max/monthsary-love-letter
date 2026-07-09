'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const ReasonsSection = () => {
  const [currentReason, setCurrentReason] = useState(0);

  // 100 reasons to love someone
  const reasons = [
    "Because you always make me smile.",
    "Because you're my safe place.",
    "Because your laugh is my favorite sound.",
    "Because every day is better with you.",
    "Because you make me want to be better.",
    "Because you listen to me without judgment.",
    "Because you make ordinary moments magical.",
    "Because you believe in me when I don't believe in myself.",
    "Because you have the most beautiful heart.",
    "Because you make me feel at home anywhere.",
    "Because you're incredibly thoughtful.",
    "Because you make me laugh until my stomach hurts.",
    "Because you see the good in everyone.",
    "Because you're my favorite person to talk to.",
    "Because you make me feel loved unconditionally.",
    "Because you're patient with my silly moods.",
    "Because you remember the little things.",
    "Because you make me feel like the luckiest person alive.",
    "Because you're genuinely kind to everyone.",
    "Because you make me want to explore the world.",
    "Because you give the best hugs.",
    "Because you make boring things fun.",
    "Because you're incredibly smart and inspire me.",
    "Because you make me feel beautiful.",
    "Because you're my biggest cheerleader.",
    "Because you make me feel understood.",
    "Because you have amazing taste in everything.",
    "Because you make me feel calm in chaos.",
    "Because you're incredibly creative.",
    "Because you make every holiday special.",
    "Because you're my favorite adventure.",
    "Because you make me feel worthy of love.",
    "Because you're incredibly generous.",
    "Because you make me want to take more pictures.",
    "Because you're my favorite hello and hardest goodbye.",
    "Because you make me feel like I can do anything.",
    "Because you have the most adorable quirks.",
    "Because you make me feel cherished.",
    "Because you're incredibly brave.",
    "Because you make me want to be more grateful.",
    "Because you turn my bad days into good ones.",
    "Because you're my favorite distraction.",
    "Because you make me feel like I belong.",
    "Because you're incredibly supportive.",
    "Because you make me want to slow down and enjoy life.",
    "Because you have the most beautiful eyes.",
    "Because you make me feel accepted for who I am.",
    "Because you're incredibly loyal.",
    "Because you make me want to try new things.",
    "Because you're my favorite reason to stay up late.",
    "Because you make me feel emotionally safe.",
    "Because you're incredibly wise.",
    "Because you make me want to be more present.",
    "Because you're my favorite person to share silence with.",
    "Because you make me feel like I matter.",
    "Because you're incredibly compassionate.",
    "Because you make me want to build a future together.",
    "Because you're my favorite person to share good news with.",
    "Because you make me feel like home is wherever you are.",
    "Because you're incredibly determined.",
    "Because you make me want to love deeper.",
    "Because you're my favorite person to be weird with.",
    "Because you make me feel like I can trust completely.",
    "Because you're incredibly graceful.",
    "Because you make me want to create more memories.",
    "Because you're my favorite person to grow with.",
    "Because you make me feel like love is easy.",
    "Because you're incredibly resilient.",
    "Because you make me want to appreciate the small things.",
    "Because you're my favorite person to share dreams with.",
    "Because you make me feel like anything is possible.",
    "Because you're incredibly authentic.",
    "Because you make me want to be more romantic.",
    "Because you're my favorite person to be vulnerable with.",
    "Because you make me feel like I found my person.",
    "Because you're incredibly nurturing.",
    "Because you make me want to celebrate life more.",
    "Because you're my favorite person to share fears with.",
    "Because you make me feel like love should feel.",
    "Because you're incredibly intuitive.",
    "Because you make me want to dance in the kitchen.",
    "Because you're my favorite person to be honest with.",
    "Because you make me feel like I'm enough.",
    "Because you're incredibly passionate.",
    "Because you make me want to write love letters.",
    "Because you're my favorite person to plan with.",
    "Because you make me feel like time stops.",
    "Because you're incredibly empathetic.",
    "Because you make me want to take more risks.",
    "Because you're my favorite person to share inside jokes with.",
    "Because you make me feel like I'm living a love story.",
    "Because you're incredibly magnetic.",
    "Because you make me want to be more spontaneous.",
    "Because you're my favorite person to share comfortable silence with.",
    "Because you make me feel like I'm exactly where I belong.",
    "Because you're incredibly genuine.",
    "Because you make me want to appreciate every moment.",
    "Because you're my favorite person to share everything with.",
    "Because you make me feel like love is the most natural thing in the world.",
    "Because you're incredibly amazing.",
    "Because you make me want to love you forever.",
    "Because you're my favorite person in the entire world.",
    "Because loving you feels like coming home.",
  ];

  const nextReason = () => {
    setCurrentReason((prev) => (prev + 1) % reasons.length);
  };

  const prevReason = () => {
    setCurrentReason((prev) => (prev - 1 + reasons.length) % reasons.length);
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
        <div className="absolute top-16 left-8 text-4xl opacity-15 animate-pulse">💝</div>
        <div className="absolute top-32 right-12 text-3xl opacity-10 animate-pulse reasons-delay-1">💖</div>
        <div className="absolute bottom-40 left-16 text-4xl opacity-15 animate-pulse reasons-delay-2">💕</div>
        <div className="absolute bottom-20 right-10 text-3xl opacity-10 animate-pulse reasons-delay-3">💗</div>
        
        {/* Floating hearts */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-charcoal-500 opacity-8"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${Math.random() * 16 + 12}px`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.05, 0.15, 0.05],
              rotate: [0, 360],
            }}
            transition={{
              duration: Math.random() * 6 + 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            ♡
          </motion.div>
        ))}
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
            100 Reasons Why I Love You
          </h2>
          <motion.div
            className="text-5xl mb-6"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            💖
          </motion.div>
          <p className="font-cormorant text-xl text-charcoal-500 italic">
            Every reason, a piece of my heart
          </p>
        </motion.div>

        {/* Premium Reason Card */}
        <div className="relative mb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentReason}
              className="reason-card"
              initial={{ rotateY: 90, opacity: 0, scale: 0.8 }}
              animate={{ rotateY: 0, opacity: 1, scale: 1 }}
              exit={{ rotateY: -90, opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              {/* Reason Content */}
              <div className="text-center py-16 px-12">
                <motion.div
                  className="text-6xl mb-8"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  💕
                </motion.div>
                
                <motion.p
                  className="font-cormorant text-3xl md:text-4xl leading-relaxed text-charcoal-700 mb-12 italic"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  "{reasons[currentReason]}"
                </motion.p>
                
                <div className="reason-counter">
                  <span className="font-cormorant text-lg text-charcoal-500">
                    Reason {currentReason + 1} of {reasons.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Premium Navigation */}
        <div className="flex justify-center items-center gap-8 mb-12">
          <motion.button
            className="reason-nav-btn"
            onClick={prevReason}
            whileHover={{ scale: 1.05, x: -3 }}
            whileTap={{ scale: 0.95 }}
            disabled={currentReason === 0}
          >
            <span className="text-xl">←</span>
            <span className="font-cormorant text-lg ml-2">Previous</span>
          </motion.button>
          
          <motion.button
            className="reason-nav-btn reason-nav-btn-primary"
            onClick={nextReason}
            whileHover={{ scale: 1.05, x: 3 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="font-cormorant text-lg mr-2">
              {currentReason === reasons.length - 1 ? 'Start Over' : 'Next'}
            </span>
            <span className="text-xl">
              {currentReason === reasons.length - 1 ? '↻' : '→'}
            </span>
          </motion.button>
        </div>

        {/* Elegant Progress Bar */}
        <motion.div
          className="max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="progress-container">
            <motion.div
              className="progress-bar"
              initial={{ width: 0 }}
              animate={{ width: `${((currentReason + 1) / reasons.length) * 100}%` }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
          </div>
          <div className="flex justify-between mt-4 font-cormorant text-sm text-charcoal-500">
            <span>Started with love</span>
            <span>{Math.round(((currentReason + 1) / reasons.length) * 100)}% complete</span>
            <span>Forever to go</span>
          </div>
        </motion.div>

        {/* Bottom ornament */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          <div className="font-great-vibes text-3xl text-charcoal-500 opacity-60">
            ♡ Every reason is true ♡
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default ReasonsSection;