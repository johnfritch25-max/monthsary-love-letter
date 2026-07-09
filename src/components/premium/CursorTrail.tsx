'use client';

import { useEffect, useState } from 'react';

interface TrailDot {
  id: string;
  x: number;
  y: number;
}

const CursorTrail = () => {
  const [dots, setDots] = useState<TrailDot[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) return;

    const handleMouseMove = (e: MouseEvent) => {
      const newDot: TrailDot = {
        id: `trail-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        x: e.clientX,
        y: e.clientY,
      };

      setDots(prev => [...prev, newDot]);

      // Remove the dot after animation completes
      setTimeout(() => {
        setDots(prev => prev.filter(dot => dot.id !== newDot.id));
      }, 1000);
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, [isClient]);

  if (!isClient) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[999]">
      {dots.map(dot => (
        <div
          key={dot.id}
          className="cursor-trail fixed"
          style={{
            left: `${dot.x - 2}px`,
            top: `${dot.y - 2}px`,
          }}
        />
      ))}
    </div>
  );
};

export default CursorTrail;