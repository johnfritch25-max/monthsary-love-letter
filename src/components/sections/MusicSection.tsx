'use client';

import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { RELATIONSHIP_DATA } from '@/data/constants';
import { useMusic } from '@/contexts/MusicContext';

const MusicSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(75);
  const [duration, setDuration] = useState(222); // 3:42 in seconds
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  // Use music context for coordination
  const { pauseBackgroundForMusicSection, resumeBackgroundFromMusicSection } = useMusic();

  const song = RELATIONSHIP_DATA.song;

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        // Pausing music section - resume background music
        audioRef.current.pause();
        setIsPlaying(false);
        resumeBackgroundFromMusicSection();
      } else {
        // Starting music section - pause background music
        pauseBackgroundForMusicSection();
        audioRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseInt(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newProgress = parseInt(e.target.value);
    setProgress(newProgress);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * duration;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Audio event handlers
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      const currentProgress = (audio.currentTime / audio.duration) * 100;
      setProgress(currentProgress || 0);
      setCurrentTime(audio.currentTime || 0);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 222);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      // Song ended - resume background music
      resumeBackgroundFromMusicSection();
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);

    // Cleanup function - resume background music if component unmounts while playing
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      
      // If music section was playing when component unmounts, resume background
      if (isPlaying) {
        resumeBackgroundFromMusicSection();
      }
    };
  }, [isPlaying, resumeBackgroundFromMusicSection]);

  return (
    <motion.section
      className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden py-20 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-12 text-4xl opacity-15 animate-pulse">🎵</div>
        <div className="absolute top-40 right-16 text-3xl opacity-10 animate-pulse music-note-delay-1">🎶</div>
        <div className="absolute bottom-32 left-20 text-4xl opacity-15 animate-pulse music-note-delay-2">♪</div>
        <div className="absolute bottom-20 right-12 text-3xl opacity-10 animate-pulse music-note-delay-3">♫</div>
        
        {/* Floating musical notes when playing */}
        {isPlaying && Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute text-charcoal-500 opacity-20 floating-note`}
            data-note-index={i}
            animate={{
              y: [0, -80, -160, -240],
              opacity: [0.2, 0.4, 0.2, 0],
              rotate: [0, 15, -15, 0],
              scale: [1, 1.2, 1, 0.8],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeOut",
            }}
          >
            {['🎵', '🎶', '♪', '♫'][i % 4]}
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        {/* Section Title */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          <h2 className="font-great-vibes text-7xl md:text-8xl text-charcoal-700 mb-4">
            Our Song
          </h2>
          <motion.div
            className="text-5xl mb-6"
            animate={{ 
              scale: isPlaying ? [1, 1.1, 1] : [1, 1.05, 1],
              rotate: isPlaying ? [0, 5, -5, 0] : [0, 2, -2, 0]
            }}
            transition={{ 
              duration: isPlaying ? 1.5 : 3,
              repeat: Infinity 
            }}
          >
            🎵
          </motion.div>
          <p className="font-cormorant text-xl text-charcoal-500 italic">
            The melody of our hearts
          </p>
        </motion.div>

        {/* Premium Music Player */}
        <motion.div
          className="music-player-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1, type: "spring" }}
        >
          {/* Album Art and Song Info */}
          <div className="flex flex-col lg:flex-row items-center gap-12 mb-12">
            {/* Vinyl Record / Album Art */}
            <motion.div
              className="music-album-container"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="music-vinyl"
                animate={{
                  rotate: isPlaying ? [0, 360] : 0,
                }}
                transition={{
                  duration: isPlaying ? 8 : 0,
                  repeat: isPlaying ? Infinity : 0,
                  ease: "linear",
                }}
              >
                <div className="vinyl-center">
                  <span className="text-4xl">🎵</span>
                </div>
              </motion.div>
              
              {/* Needle */}
              <motion.div
                className="vinyl-needle"
                animate={{
                  rotate: isPlaying ? 25 : 0,
                  x: isPlaying ? 8 : 0,
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              />
            </motion.div>

            {/* Song Information */}
            <div className="text-center lg:text-left flex-1">
              <motion.h3
                className="font-great-vibes text-5xl md:text-6xl text-charcoal-700 mb-4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
              >
                {song.title}
              </motion.h3>
              <motion.p
                className="font-cormorant text-2xl md:text-3xl text-charcoal-500 mb-8"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
              >
                by {song.artist}
              </motion.p>
              
              {/* Play Controls */}
              <div className="flex items-center justify-center lg:justify-start gap-6 mb-8">
                <motion.button
                  className="music-play-btn"
                  onClick={togglePlay}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-2xl">
                    {isPlaying ? '⏸️' : '▶️'}
                  </span>
                </motion.button>
                
                {/* Volume Control */}
                <div className="flex items-center gap-3">
                  <span className="text-xl opacity-70">🔊</span>
                  <div className="volume-slider-container">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={volume}
                      onChange={handleVolumeChange}
                      className="volume-slider"
                      aria-label="Volume control"
                      title="Adjust volume"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between font-cormorant text-sm text-charcoal-500 mb-3">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
            <div className="progress-bar-container">
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={handleProgressChange}
                className="progress-slider"
                aria-label="Song progress"
                title="Seek in song"
              />
            </div>
          </div>

          {/* Song Description */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <motion.p
              className="font-cormorant text-2xl md:text-3xl text-charcoal-700 mb-6 italic"
              animate={{ opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              "This song always reminds me of us."
            </motion.p>
            <p className="font-cormorant text-lg leading-relaxed text-charcoal-500 max-w-3xl mx-auto">
              Every time I hear it, I think of your smile and how perfect we are together. 
              It captures exactly how I feel about you - like you're perfect for me in every way.
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom ornament */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <div className="font-great-vibes text-3xl text-charcoal-500 opacity-60">
            ♪ ♫ ♪ ♫ ♪
          </div>
        </motion.div>
      </div>

      {/* Hidden audio element */}
      {song.audioUrl && (
        <audio 
          ref={audioRef} 
          src={song.audioUrl}
          preload="metadata"
          onLoadedMetadata={() => setDuration(audioRef.current?.duration || 222)}
        />
      )}
    </motion.section>
  );
};

export default MusicSection;