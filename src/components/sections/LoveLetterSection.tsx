'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import TypewriterText from '../animations/TypewriterText';
import { RELATIONSHIP_DATA } from '@/data/constants';

interface LoveLetterSectionProps {
  onContinue: () => void;
}

const LoveLetterSection = ({ onContinue }: LoveLetterSectionProps) => {
  const [showContinueButton, setShowContinueButton] = useState(false);
  const [isUnfolding, setIsUnfolding] = useState(true);
  const [showLetterContent, setShowLetterContent] = useState(false);

  useEffect(() => {
    // Start unfolding animation
    setTimeout(() => {
      setIsUnfolding(false);
      setShowLetterContent(true);
    }, 2000);
  }, []);

  return (
    <motion.section
      className="min-h-screen flex items-center justify-center p-4 md:p-8 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
    >
      <div className="max-w-4xl w-full relative">
        {/* Premium Paper Letter */}
        <motion.div
          className="relative mx-auto"
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {/* Paper shadow and base */}
          <motion.div
            className="absolute inset-0 rounded-lg"
            style={{
              background: 'rgba(0, 0, 0, 0.1)',
              filter: 'blur(15px)',
              transform: 'translateY(10px) translateX(5px)',
            }}
            animate={isUnfolding ? {
              scaleY: 0.3,
            } : {
              scaleY: 1,
            }}
            transition={{ duration: 2, ease: "easeOut" }}
          />

          {/* Main letter paper */}
          <motion.div
            className="relative paper rounded-lg overflow-hidden"
            style={{
              minHeight: '600px',
              maxWidth: '800px',
              margin: '0 auto',
            }}
            animate={isUnfolding ? {
              scaleY: 0.3,
              rotateX: -75,
            } : {
              scaleY: 1,
              rotateX: 0,
            }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            {/* Paper texture and lines */}
            <div className="absolute inset-0 p-8 md:p-16">
              {/* Notebook lines */}
              <div className="absolute left-20 top-0 bottom-0 w-px bg-blush-200 opacity-30" />
              {[...Array(25)].map((_, i) => (
                <div
                  key={i}
                  className="absolute left-0 right-0 border-b border-blush-100 opacity-20"
                  style={{ top: `${80 + i * 24}px` }}
                />
              ))}
              
              {/* Three-hole punch marks */}
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="absolute left-6 w-4 h-4 rounded-full bg-white border-2 border-blush-200"
                  style={{ top: `${150 + i * 150}px` }}
                />
              ))}
            </div>

            {/* Letter content */}
            {showLetterContent && (
              <motion.div
                className="relative z-10 p-8 md:p-16 h-full flex flex-col justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                {/* Letter header */}
                <motion.div
                  className="text-center mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <p className="font-cormorant text-charcoal-500 text-lg mb-2">
                    {new Date().toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </p>
                </motion.div>

                {/* Letter body */}
                <motion.div
                  className="font-great-vibes text-2xl md:text-3xl text-charcoal-700 leading-relaxed text-left pl-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  <TypewriterText
                    text={RELATIONSHIP_DATA.loveLetterText}
                    speed={80}
                    onComplete={() => setShowContinueButton(true)}
                  />
                </motion.div>
              </motion.div>
            )}

            {/* Paper fold lines */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Horizontal fold lines */}
              <div 
                className="absolute left-0 right-0 border-t border-charcoal-200 opacity-20"
                style={{ top: '33.33%' }}
              />
              <div 
                className="absolute left-0 right-0 border-t border-charcoal-200 opacity-20"
                style={{ top: '66.66%' }}
              />
              
              {/* Vertical fold line */}
              <div 
                className="absolute top-0 bottom-0 border-l border-charcoal-200 opacity-20"
                style={{ left: '50%' }}
              />
            </div>
          </motion.div>

          {/* Continue button */}
          {showContinueButton && (
            <motion.div
              className="text-center mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <button
                onClick={onContinue}
                className="btn-premium font-cormorant text-lg"
              >
                Continue Our Journey →
              </button>
            </motion.div>
          )}
        </motion.div>

        {/* Ambient decorations */}
        <motion.div
          className="absolute top-20 left-10 text-2xl opacity-30 pointer-events-none"
          animate={{
            y: [0, -12, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          🌹
        </motion.div>

        <motion.div
          className="absolute bottom-20 right-10 text-xl opacity-25 pointer-events-none"
          animate={{
            y: [0, -8, 0],
            rotate: [0, -8, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          ✨
        </motion.div>

        <motion.div
          className="absolute top-1/2 -left-10 text-lg opacity-20 pointer-events-none"
          animate={{
            x: [0, 15, 0],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          💕
        </motion.div>
      </div>
    </motion.section>
  );
};

export default LoveLetterSection;