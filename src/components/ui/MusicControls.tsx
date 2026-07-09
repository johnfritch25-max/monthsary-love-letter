'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useBackgroundMusic } from '@/hooks/useBackgroundMusic';

interface MusicControlsProps {
  audioUrl?: string | null;
}

const MusicControls = ({ audioUrl }: MusicControlsProps) => {
  const [showVolumeControl, setShowVolumeControl] = useState(false);
  const { isPlaying, isLoaded, volume, toggle, setVolume } = useBackgroundMusic(audioUrl);

  // Don't show controls if no audio URL is provided
  if (!audioUrl) {
    return (
      <div className="fixed top-6 right-6 z-50">
        <motion.div
          className="glass-soft px-4 py-2 rounded-full text-charcoal-500 text-sm font-cormorant"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
        >
          🎵 No music file
        </motion.div>
      </div>
    );
  }

  return (
    <div className="fixed top-6 right-6 z-50">
      <div className="flex items-center gap-3">
        {/* Volume Control */}
        <AnimatePresence>
          {showVolumeControl && (
            <motion.div
              className="glass px-4 py-3 rounded-full flex items-center gap-3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-charcoal-600 text-sm">🎵</span>
              <input
                type="range"
                min="0"
                max="100"
                value={volume * 100}
                onChange={(e) => setVolume(parseInt(e.target.value) / 100)}
                className="w-20 h-1 bg-white/30 rounded-full appearance-none cursor-pointer"
                aria-label="Volume control"
                title={`Volume: ${Math.round(volume * 100)}%`}
              />
              <span className="text-charcoal-600 text-xs font-cormorant">
                {Math.round(volume * 100)}%
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Music Button */}
        <motion.button
          type="button"
          className="glass px-4 py-3 rounded-full text-charcoal-700 hover:text-charcoal-800 transition-all duration-300"
          onClick={toggle}
          onMouseEnter={() => setShowVolumeControl(true)}
          onMouseLeave={() => setShowVolumeControl(false)}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          title={isLoaded ? (isPlaying ? "Pause music" : "Play music") : "Loading..."}
        >
          <div className="flex items-center gap-2">
            {!isLoaded ? (
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="text-lg"
              >
                ⏳
              </motion.span>
            ) : isPlaying ? (
              <>
                <span className="text-lg">⏸️</span>
                <motion.span
                  className="text-xs"
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  ♪
                </motion.span>
                <span className="font-cormorant text-sm">Playing</span>
              </>
            ) : (
              <>
                <span className="text-lg">▶️</span>
                <span className="font-cormorant text-sm">Play Music</span>
              </>
            )}
          </div>
        </motion.button>
      </div>
    </div>
  );
};

export default MusicControls;