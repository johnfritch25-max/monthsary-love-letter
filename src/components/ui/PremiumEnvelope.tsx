'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface PremiumEnvelopeProps {
  onOpen: () => void;
  className?: string;
}

const PremiumEnvelope = ({ onOpen, className = '' }: PremiumEnvelopeProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpening, setIsOpening] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleClick = () => {
    if (isOpening) return;
    
    setIsOpening(true);
    // Trigger the opening animation sequence
    setTimeout(() => {
      onOpen();
    }, 4000); // 4 second opening animation as specified
  };

  if (!isClient) {
    return (
      <div className={`relative ${className}`}>
        <div className="premium-envelope">
          <div className="envelope-texture" />
          <div className="absolute inset-0 flex items-center justify-center z-5">
            <div className="text-center">
              <p className="font-great-vibes text-2xl text-charcoal-700 mb-2">
                For My Love
              </p>
              <p className="font-cormorant text-sm text-charcoal-500 italic">
                Open with care ♡
              </p>
            </div>
          </div>
          <div className="wax-seal" />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {/* Ambient lighting behind envelope */}
      <div 
        className={`envelope-ambient-light ${isHovered ? 'hovered' : ''}`}
      />

      {/* Main envelope container */}
      <motion.div
        className="relative cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
        animate={isOpening ? {
          y: -30,
          scale: 1.05,
        } : isHovered ? {
          y: -8,
          scale: 1.02,
        } : {
          y: 0,
          scale: 1,
        }}
        transition={{ 
          duration: isOpening ? 1.5 : 0.6, 
          ease: "easeOut",
          type: "spring",
          stiffness: 100 
        }}
      >
        {/* Envelope body */}
        <div className={`premium-envelope ${isHovered ? 'hover' : ''}`}>
          {/* Paper texture overlay */}
          <div className="envelope-texture" />

          {/* Envelope flap */}
          <motion.div
            className="envelope-flap"
            animate={isOpening ? {
              rotateX: -180,
            } : {}}
            transition={{ duration: 2, delay: isOpening ? 1 : 0, ease: "easeInOut" }}
          />

          {/* Elegant calligraphy on envelope */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="text-center">
              <p className="font-great-vibes text-2xl text-charcoal-700 mb-2">
                For My Love
              </p>
              <p className="font-cormorant text-sm text-charcoal-500 italic">
                Open with care ♡
              </p>
            </div>
          </motion.div>

          {/* Wax seal */}
          <motion.div
            className={`wax-seal ${isHovered ? 'hover' : ''}`}
            animate={isOpening ? {
              scale: [1, 1.2, 0.8, 0],
              rotate: [0, 15, -15, 0],
            } : isHovered ? {
              scale: 1.1,
            } : {
              scale: 1,
            }}
            transition={{ 
              duration: isOpening ? 1.5 : 0.4, 
              delay: isOpening ? 0.5 : 0,
              ease: "easeInOut" 
            }}
          />

          {/* Letter inside (shows during opening animation) */}
          {isOpening && (
            <motion.div
              className="absolute top-8 left-8 right-8 bottom-8 z-15"
              initial={{ 
                y: 20, 
                opacity: 0, 
                scale: 0.9,
                rotateX: -90 
              }}
              animate={{ 
                y: -40, 
                opacity: 1, 
                scale: 1,
                rotateX: 0 
              }}
              transition={{ 
                duration: 2, 
                delay: 2.5, 
                ease: "easeOut" 
              }}
            >
              <div className="w-full h-full rounded-md shadow-lg paper">
                <div className="p-6 flex items-center justify-center h-full">
                  <div className="text-center">
                    <p className="font-great-vibes text-3xl text-charcoal-700">
                      My Love...
                    </p>
                    <p className="font-cormorant text-charcoal-500 mt-2">
                      💕
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Floating animation for idle state */}
      {!isOpening && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            y: [0, -8, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      )}
    </div>
  );
};

export default PremiumEnvelope;