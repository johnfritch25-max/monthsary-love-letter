'use client';

import { useState, useEffect } from 'react';

interface TypewriterTextProps {
  text: string;
  speed?: number;
  className?: string;
  onComplete?: () => void;
}

const TypewriterText = ({ 
  text, 
  speed = 80, 
  className = '', 
  onComplete 
}: TypewriterTextProps) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText(text.slice(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, speed);

      return () => clearTimeout(timer);
    } else if (onComplete) {
      // Add a small delay before calling onComplete for better UX
      setTimeout(onComplete, 1000);
    }
  }, [currentIndex, text, speed, onComplete]);

  return (
    <span className={className}>
      {displayedText}
      {currentIndex < text.length && (
        <span 
          className="animate-pulse ml-1"
          style={{ 
            color: '#E7C97F',
            textShadow: '0 0 8px rgba(231, 201, 127, 0.4)',
          }}
        >
          |
        </span>
      )}
    </span>
  );
};

export default TypewriterText;