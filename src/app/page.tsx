'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from '@/components/ui/LoadingScreen';

import IntroSection from '@/components/sections/IntroSection';
import LoveLetterSection from '@/components/sections/LoveLetterSection';
import MemoriesSection from '@/components/sections/MemoriesSection';
import TimelineSection from '@/components/sections/TimelineSection';
import TimerSection from '@/components/sections/TimerSection';
import ReasonsSection from '@/components/sections/ReasonsSection';
import MusicSection from '@/components/sections/MusicSection';
import LoveMeterSection from '@/components/sections/LoveMeterSection';
import SecretMessageSection from '@/components/sections/SecretMessageSection';
import FinalSurpriseSection from '@/components/sections/FinalSurpriseSection';
import EndingSection from '@/components/sections/EndingSection';
import PremiumBackground from '@/components/premium/PremiumBackground';
import CursorTrail from '@/components/premium/CursorTrail';
import { SECTION_IDS, RELATIONSHIP_DATA } from '@/data/constants';
import { useScrollToSection } from '@/hooks/useScrollToSection';
import { MusicProvider } from '@/contexts/MusicContext';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentSection, setCurrentSection] = useState<string>('loading');
  const [enableAnimations, setEnableAnimations] = useState(true);
  const scrollToSection = useScrollToSection();
  
  // Check for performance mode
  useEffect(() => {
    const isLowPowerMode = 
      (typeof navigator !== 'undefined' && navigator.hardwareConcurrency <= 2) ||
      (typeof window !== 'undefined' && window.innerWidth <= 768);
    
    if (isLowPowerMode) {
      setEnableAnimations(false);
    }
  }, []);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setCurrentSection(SECTION_IDS.INTRO);
  };

  const handleOpenLetter = async () => {
    setCurrentSection(SECTION_IDS.LETTER);
    setTimeout(() => {
      scrollToSection(SECTION_IDS.LETTER);
    }, 100);
  };

  const handleContinueFromLetter = () => {
    setCurrentSection(SECTION_IDS.MEMORIES);
    setTimeout(() => {
      scrollToSection(SECTION_IDS.MEMORIES);
    }, 100);
  };

  return (
    <MusicProvider backgroundAudioUrl={RELATIONSHIP_DATA.backgroundMusic.audioUrl}>
      <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Global Premium Background and Effects - Only show after loading */}
      {!isLoading && enableAnimations && (
        <>
          <CursorTrail />
        </>
      )}

      {/* Performance Toggle Button */}
      {!isLoading && (
        <div className="fixed top-4 left-4 z-50">
          <button
            type="button"
            className="glass-soft p-3 rounded-full text-charcoal-600 hover:text-charcoal-700 transition-colors text-sm hover:scale-105"
            onClick={() => setEnableAnimations(!enableAnimations)}
            aria-label="Toggle animations"
            title={enableAnimations ? "Disable animations (better performance)" : "Enable animations"}
          >
            {enableAnimations ? '🎭' : '⚡'}
          </button>
        </div>
      )}


      {/* Loading Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onLoadingComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {/* Main Content */}
      {!isLoading && (
        <div className="relative w-full">
          {/* Intro Section */}
          <div id={SECTION_IDS.INTRO} className="w-full">
            <IntroSection onOpenLetter={handleOpenLetter} />
          </div>

          {/* Love Letter Section */}
          {currentSection !== SECTION_IDS.INTRO && (
            <div id={SECTION_IDS.LETTER} className="w-full">
              <LoveLetterSection onContinue={handleContinueFromLetter} />
            </div>
          )}

          {/* Rest of the sections */}
          {currentSection !== SECTION_IDS.INTRO && currentSection !== SECTION_IDS.LETTER && (
            <>
              <div id={SECTION_IDS.MEMORIES} className="w-full">
                <MemoriesSection />
              </div>

              <div id={SECTION_IDS.TIMELINE} className="w-full">
                <TimelineSection />
              </div>

              <div id={SECTION_IDS.TIMER} className="w-full">
                <TimerSection />
              </div>

              <div id={SECTION_IDS.REASONS} className="w-full">
                <ReasonsSection />
              </div>

              <div id={SECTION_IDS.MUSIC} className="w-full">
                <MusicSection />
              </div>

              <div id={SECTION_IDS.LOVE_METER} className="w-full">
                <LoveMeterSection />
              </div>

              <div id={SECTION_IDS.SECRET_MESSAGE} className="w-full">
                <SecretMessageSection />
              </div>

              <div id={SECTION_IDS.FINAL_SURPRISE} className="w-full">
                <FinalSurpriseSection />
              </div>

              <div id={SECTION_IDS.ENDING} className="w-full">
                <EndingSection />
              </div>
            </>
          )}
        </div>
      )}
      </div>
    </MusicProvider>
  );
}
