'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import PremiumEnvelope from '../ui/PremiumEnvelope';
import { useMusic } from '@/contexts/MusicContext';

interface IntroSectionProps {
  onOpenLetter: () => void;
}

const IntroSection = ({ onOpenLetter }: IntroSectionProps) => {
  const [isEnvelopeOpening, setIsEnvelopeOpening] = useState(false);
  const { backgroundMusic } = useMusic();

  const handleOpenLetter = async () => {
    setIsEnvelopeOpening(true);
    
    // Start background music when envelope opens
    try {
      await backgroundMusic.play();
    } catch (error) {
      console.log('Music autoplay blocked by browser');
    }
    
    onOpenLetter();
  };

  return (
    <motion.section
      className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <div className="text-center z-20 max-w-4xl mx-auto">
        {/* Subtitle with icon */}
        <motion.div
          className="mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="text-4xl mb-3">💌</div>
          <p className="font-cormorant text-xl md:text-2xl text-charcoal-500 italic">
            A Letter Made Especially For You
          </p>
        </motion.div>

        {/* Main title */}
        <motion.h1
          className="font-great-vibes text-6xl md:text-8xl lg:text-9xl text-charcoal-700 mb-8 leading-tight"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1 }}
        >
          For Someone Very Special
        </motion.h1>

        {/* Heart */}
        <motion.div 
          className="text-5xl mb-8"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.6, type: "spring" }}
        >
          ❤️
        </motion.div>

        {/* Description */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <p className="font-cormorant text-xl md:text-2xl text-charcoal-500 leading-relaxed max-w-2xl mx-auto">
            I created something from my heart.
          </p>
          <p className="font-cormorant text-lg md:text-xl text-charcoal-500 mt-2 opacity-80">
            Take your time, and enjoy every little moment.
          </p>
        </motion.div>

        {/* Premium Envelope */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.3, duration: 1, ease: "easeOut" }}
        >
          <PremiumEnvelope 
            onOpen={handleOpenLetter}
            className="mx-auto"
          />
        </motion.div>

        {/* Instruction text */}
        {!isEnvelopeOpening && (
          <motion.p
            className="font-cormorant text-lg text-charcoal-500 opacity-70 italic"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            Click the envelope to open your letter ♡
          </motion.p>
        )}
      </div>

      {/* Decorative elements */}
      <motion.div
        className="absolute top-20 left-10 md:left-20 text-3xl opacity-30 pointer-events-none"
        animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        🌸
      </motion.div>

      <motion.div
        className="absolute top-40 right-10 md:right-20 text-2xl opacity-25 pointer-events-none"
        animate={{ y: [0, -10, 0], rotate: [0, -8, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        ✨
      </motion.div>

      <motion.div
        className="absolute bottom-20 left-10 md:left-20 text-2xl opacity-20 pointer-events-none"
        animate={{ y: [0, -12, 0], x: [0, 5, -5, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      >
        💕
      </motion.div>

      <motion.div
        className="absolute bottom-32 right-10 md:right-20 text-3xl opacity-25 pointer-events-none"
        animate={{ y: [0, -18, 0], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        🎀
      </motion.div>
    </motion.section>
  );
};

export default IntroSection;