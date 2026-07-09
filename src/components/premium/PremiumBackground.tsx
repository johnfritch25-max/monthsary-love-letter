'use client';

import { useEffect, useState } from 'react';

interface FloatingElement {
  id: string;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  type: 'bokeh' | 'sparkle' | 'petal';
}

import ClientOnly from '../ui/ClientOnly';

const PremiumBackground = () => {
  const [elements, setElements] = useState<FloatingElement[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const generateElements = () => {
      const newElements: FloatingElement[] = [];
      const timestamp = Date.now();
      
      // Bokeh lights (5)
      for (let i = 0; i < 5; i++) {
        newElements.push({
          id: `bokeh-${timestamp}-${i}`,
          x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800),
          y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 600),
          size: Math.random() * 60 + 40,
          duration: Math.random() * 10 + 20,
          delay: Math.random() * 10,
          type: 'bokeh',
        });
      }

      // Sparkles (8)
      for (let i = 0; i < 8; i++) {
        newElements.push({
          id: `sparkle-${timestamp}-${i}`,
          x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800),
          y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 600),
          size: Math.random() * 3 + 1,
          duration: Math.random() * 2 + 3,
          delay: Math.random() * 5,
          type: 'sparkle',
        });
      }

      // Petals (4)
      for (let i = 0; i < 4; i++) {
        newElements.push({
          id: `petal-${timestamp}-${i}`,
          x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800),
          y: -50,
          size: Math.random() * 8 + 8,
          duration: Math.random() * 5 + 12,
          delay: Math.random() * 8,
          type: 'petal',
        });
      }

      setElements(newElements);
    };

    generateElements();
    const interval = setInterval(generateElements, 25000);
    
    return () => clearInterval(interval);
  }, [isClient]);

  if (!isClient) {
    return (
      <>
        <div className="premium-background fixed inset-0 z-[-2]" />
        <div className="vignette fixed inset-0 z-[-1]" />
      </>
    );
  }

  return (
    <>
      {/* Premium gradient background */}
      <div className="premium-background fixed inset-0 z-[-2]" />
      
      {/* Soft vignette overlay */}
      <div className="vignette fixed inset-0 z-[-1]" />
      
      {/* Floating elements */}
      <div className="floating-elements fixed inset-0 pointer-events-none z-[1]">
        {elements.map((element) => {
          const elementStyle = {
            left: `${element.x}px`,
            top: `${element.y}px`,
            animationDuration: `${element.duration}s`,
            animationDelay: `${element.delay}s`,
          };

          if (element.type === 'bokeh') {
            return (
              <div
                key={element.id}
                className="bokeh-light absolute rounded-full"
                style={{
                  ...elementStyle,
                  width: `${element.size}px`,
                  height: `${element.size}px`,
                }}
              />
            );
          }

          if (element.type === 'sparkle') {
            return (
              <div
                key={element.id}
                className="sparkle absolute"
                style={{
                  ...elementStyle,
                  width: `${element.size}px`,
                  height: `${element.size}px`,
                }}
              />
            );
          }

          if (element.type === 'petal') {
            return (
              <div
                key={element.id}
                className="petal absolute opacity-60"
                style={{
                  ...elementStyle,
                  fontSize: `${element.size}px`,
                }}
              >
                🌸
              </div>
            );
          }

          return null;
        })}
      </div>
    </>
  );
};

export default PremiumBackground;