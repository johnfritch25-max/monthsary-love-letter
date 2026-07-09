'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import TypewriterText from '../animations/TypewriterText';
import { RELATIONSHIP_DATA } from '@/data/constants';

const SecretMessageSection = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [userAnswer, setUserAnswer] = useState('');
  const [showError, setShowError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const question = "What is my favorite nickname for you?";
  const correctAnswer = RELATIONSHIP_DATA.favoriteNickname;
  const secretMessage = RELATIONSHIP_DATA.secretMessage;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Add a small delay for dramatic effect
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (userAnswer.toLowerCase().trim() === correctAnswer.toLowerCase()) {
      setIsUnlocked(true);
      setShowError(false);
    } else {
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    }
    setIsLoading(false);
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
        <div className="absolute top-20 left-12 text-4xl opacity-15 animate-pulse">🔐</div>
        <div className="absolute top-40 right-16 text-3xl opacity-10 animate-pulse secret-delay-1">🗝️</div>
        <div className="absolute bottom-32 left-20 text-4xl opacity-15 animate-pulse secret-delay-2">💎</div>
        <div className="absolute bottom-20 right-12 text-3xl opacity-10 animate-pulse secret-delay-3">✨</div>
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
            Secret Message
          </h2>
          <motion.div
            className="text-5xl mb-6"
            animate={{ 
              rotate: [0, 5, -5, 0],
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity 
            }}
          >
            🔮
          </motion.div>
          <p className="font-cormorant text-xl text-charcoal-500 italic">
            A message locked away, waiting for the right key
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            // Premium Lock Screen
            <motion.div
              key="lock"
              className="secret-lock-card"
              initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 1.1, rotateY: 10 }}
              transition={{ type: "spring", stiffness: 100, duration: 0.8 }}
            >
              {/* Ornate Lock Design */}
              <div className="text-center mb-12">
                <motion.div
                  className="secret-lock-container"
                  animate={{
                    y: [0, -8, 0],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <motion.div
                    className="secret-lock-icon"
                    animate={{
                      rotate: [0, -3, 3, 0],
                      scale: [1, 1.05, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    🔒
                  </motion.div>
                  
                  {/* Lock glow rings */}
                  {Array.from({ length: 3 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="lock-glow-ring"
                      style={{
                        width: `${140 + i * 30}px`,
                        height: `${140 + i * 30}px`,
                      }}
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.2, 0.4, 0.2],
                      }}
                      transition={{
                        duration: 3 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.4,
                        ease: "easeInOut",
                      }}
                    />
                  ))}
                </motion.div>
                
                <motion.h3
                  className="font-great-vibes text-5xl md:text-6xl text-charcoal-700 mb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  This message is locked
                </motion.h3>
              </div>

              {/* Premium Question Form */}
              <form onSubmit={handleSubmit} className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                >
                  <label className="block font-cormorant text-2xl text-charcoal-600 mb-6 text-center">
                    {question}
                  </label>
                  
                  <div className="simple-input-container">
                    <input
                      type="text"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      className="simple-input"
                      placeholder="Type your answer here..."
                      required
                      disabled={isLoading}
                    />
                  </div>
                </motion.div>

                {showError && (
                  <motion.div
                    className="error-message"
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.9 }}
                  >
                    <span className="text-2xl mr-2">💭</span>
                    <p className="font-cormorant text-lg text-charcoal-600">
                      That's not quite right. Try again!
                    </p>
                  </motion.div>
                )}

                <motion.button
                  type="submit"
                  className="secret-unlock-btn"
                  disabled={isLoading || !userAnswer.trim()}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                >
                  {isLoading ? (
                    <motion.div
                      className="flex items-center justify-center gap-3"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <span className="text-xl">🔍</span>
                      <span className="font-cormorant text-lg">Unlocking...</span>
                    </motion.div>
                  ) : (
                    <div className="flex items-center justify-center gap-3">
                      <span className="text-xl">🔓</span>
                      <span className="font-cormorant text-lg">Unlock Message</span>
                    </div>
                  )}
                </motion.button>
              </form>

              {/* Elegant Hint */}
              <motion.div
                className="secret-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <span className="text-lg">💡</span>
                  <span className="font-cormorant text-sm text-charcoal-500 uppercase tracking-wider">Hint</span>
                </div>
                <p className="font-cormorant text-base text-charcoal-500 italic">
                  It's what I call you when I'm feeling extra loving 💕
                </p>
              </motion.div>
            </motion.div>
          ) : (
            // Premium Unlocked Message
            <motion.div
              key="unlocked"
              className="secret-unlock-card"
              initial={{ opacity: 0, scale: 0.8, rotateY: 10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ type: "spring", stiffness: 100, duration: 1 }}
            >
              {/* Unlock Animation */}
              <div className="text-center mb-12">
                <motion.div
                  className="unlock-celebration"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200 }}
                >
                  <motion.div
                    className="text-9xl mb-8"
                    initial={{ rotate: 0, scale: 0 }}
                    animate={{ 
                      rotate: [0, -15, 15, 0],
                      scale: [0, 1.2, 1]
                    }}
                    transition={{ 
                      duration: 1.5,
                      ease: "easeOut"
                    }}
                  >
                    🔓
                  </motion.div>
                  
                  <motion.h3
                    className="font-great-vibes text-6xl md:text-7xl text-charcoal-700 mb-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    Message Unlocked!
                  </motion.h3>
                </motion.div>
              </div>

              {/* Secret Message Display */}
              <motion.div
                className="secret-message-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                <div className="font-cormorant text-2xl md:text-3xl text-charcoal-700 leading-relaxed whitespace-pre-line">
                  <TypewriterText text={secretMessage} speed={40} />
                </div>
              </motion.div>

              {/* Celebration Effects */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute text-2xl"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0, 1.5, 0],
                      y: [0, -150],
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 3,
                      delay: 1 + i * 0.1,
                      ease: "easeOut",
                    }}
                  >
                    {['❤️', '💕', '💖', '💝', '🌟', '✨', '💎', '🎉'][Math.floor(Math.random() * 8)]}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom ornament */}
        {!isUnlocked && (
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
          >
            <div className="font-great-vibes text-3xl text-charcoal-500 opacity-60">
              ✦ The key lies in your heart ✦
            </div>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
};

export default SecretMessageSection;