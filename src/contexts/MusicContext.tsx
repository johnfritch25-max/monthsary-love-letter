'use client';

import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

interface MusicContextType {
  // Background music controls
  backgroundMusic: {
    isPlaying: boolean;
    isLoaded: boolean;
    volume: number;
    play: () => Promise<void>;
    pause: () => void;
    setVolume: (volume: number) => void;
  };
  
  // Coordination
  pauseBackgroundForMusicSection: () => void;
  resumeBackgroundFromMusicSection: () => void;
}

const MusicContext = createContext<MusicContextType | undefined>(undefined);

interface MusicProviderProps {
  children: React.ReactNode;
  backgroundAudioUrl?: string | null;
}

export const MusicProvider: React.FC<MusicProviderProps> = ({ 
  children, 
  backgroundAudioUrl 
}) => {
  // Background music state
  const [backgroundIsPlaying, setBackgroundIsPlaying] = useState(false);
  const [backgroundIsLoaded, setBackgroundIsLoaded] = useState(false);
  const [backgroundVolume, setBackgroundVolume] = useState(0.3);
  const [shouldPlayBackground, setShouldPlayBackground] = useState(false);
  
  // Music section state
  const [musicSectionIsPlaying, setMusicSectionIsPlaying] = useState(false);
  
  const backgroundAudioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize background music
  useEffect(() => {
    if (backgroundAudioUrl) {
      const audio = new Audio(backgroundAudioUrl);
      audio.loop = true;
      audio.volume = backgroundVolume;
      audio.preload = 'auto';
      
      audio.addEventListener('canplaythrough', () => {
        setBackgroundIsLoaded(true);
      });

      audio.addEventListener('error', () => {
        console.log('Background audio file not found or failed to load');
        setBackgroundIsLoaded(false);
      });

      backgroundAudioRef.current = audio;

      return () => {
        if (backgroundAudioRef.current) {
          backgroundAudioRef.current.pause();
          backgroundAudioRef.current = null;
        }
      };
    }
  }, [backgroundAudioUrl, backgroundVolume]);

  const playBackground = async () => {
    setShouldPlayBackground(true);
    
    if (backgroundAudioRef.current && backgroundIsLoaded && !musicSectionIsPlaying) {
      try {
        await backgroundAudioRef.current.play();
        setBackgroundIsPlaying(true);
      } catch (error) {
        console.warn('Could not play background music:', error);
      }
    }
  };

  const pauseBackground = () => {
    if (backgroundAudioRef.current) {
      backgroundAudioRef.current.pause();
      setBackgroundIsPlaying(false);
    }
  };

  // Effect to handle background music play/pause based on music section state
  useEffect(() => {
    const handleBackgroundMusic = async () => {
      if (!backgroundAudioRef.current || !backgroundIsLoaded) return;

      if (shouldPlayBackground && !musicSectionIsPlaying) {
        // Should play background and music section is not playing
        try {
          await backgroundAudioRef.current.play();
          setBackgroundIsPlaying(true);
        } catch (error) {
          console.warn('Could not play background music:', error);
        }
      } else if (musicSectionIsPlaying && backgroundIsPlaying) {
        // Music section is playing, pause background
        backgroundAudioRef.current.pause();
        setBackgroundIsPlaying(false);
      }
    };

    handleBackgroundMusic();
  }, [shouldPlayBackground, musicSectionIsPlaying, backgroundIsLoaded, backgroundIsPlaying]);

  const setBackgroundVolumeLevel = (newVolume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    setBackgroundVolume(clampedVolume);
    if (backgroundAudioRef.current) {
      backgroundAudioRef.current.volume = clampedVolume;
    }
  };

  const pauseBackgroundForMusicSection = () => {
    setMusicSectionIsPlaying(true);
  };

  const resumeBackgroundFromMusicSection = () => {
    setMusicSectionIsPlaying(false);
  };

  const contextValue: MusicContextType = {
    backgroundMusic: {
      isPlaying: backgroundIsPlaying,
      isLoaded: backgroundIsLoaded,
      volume: backgroundVolume,
      play: playBackground,
      pause: pauseBackground,
      setVolume: setBackgroundVolumeLevel,
    },
    pauseBackgroundForMusicSection,
    resumeBackgroundFromMusicSection,
  };

  return (
    <MusicContext.Provider value={contextValue}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (context === undefined) {
    throw new Error('useMusic must be used within a MusicProvider');
  }
  return context;
};