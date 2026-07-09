'use client';

import { useState, useEffect, useRef } from 'react';

export const useBackgroundMusic = (audioUrl?: string | null) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.loop = true;
      audio.volume = volume;
      audio.preload = 'auto';
      
      audio.addEventListener('canplaythrough', () => {
        setIsLoaded(true);
      });

      audio.addEventListener('error', (e) => {
        console.log('Audio file not found or failed to load - this is normal if no audio file exists');
        setIsLoaded(false);
      });

      audioRef.current = audio;

      return () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
      };
    }
  }, [audioUrl, volume]);

  const play = async () => {
    if (audioRef.current && isLoaded) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.warn('Could not play background music:', error);
        // Browser might block autoplay - this is normal
      }
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggle = async () => {
    if (isPlaying) {
      pause();
    } else {
      await play();
    }
  };

  const setVolumeLevel = (newVolume: number) => {
    const clampedVolume = Math.max(0, Math.min(1, newVolume));
    setVolume(clampedVolume);
    if (audioRef.current) {
      audioRef.current.volume = clampedVolume;
    }
  };

  return {
    isPlaying,
    isLoaded,
    volume,
    play,
    pause,
    toggle,
    setVolume: setVolumeLevel,
  };
};