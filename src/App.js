import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

import { siteConfig } from './data/config';
import { BackgroundParticles } from './components/BackgroundParticles';
import { Navbar, CHAPTERS } from './components/Navbar';
import { ChapterControls } from './components/ChapterControls';
import { Hero } from './components/Hero';
import { StoryTimeline } from './components/StoryTimeline';
import { MemoryGallery } from './components/MemoryGallery';
import { LoveLetter } from './components/LoveLetter';
import { BabyChapter } from './components/BabyChapter';
import { BabyLetter } from './components/BabyLetter';
import { AnniversaryCounter } from './components/AnniversaryCounter';
import { FinalSection } from './components/FinalSection';
import { MusicButton, useRomanticAudio } from './components/MusicButton';
import { PersonalizeDrawer } from './components/PersonalizeDrawer';

function App() {
  const [couple, setCouple] = useState(siteConfig.couple);
  const [currentChapter, setCurrentChapter] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const [isPersonalizeOpen, setIsPersonalizeOpen] = useState(false);

  // Unified Romantic Background Audio
  const {
    isPlaying: isPlayingMusic,
    toggleMusic,
    volume,
    setVolume,
    isMuted,
    toggleMute,
    AudioElement,
    audioTitle,
  } = useRomanticAudio(siteConfig.audio);

  const goToChapter = useCallback((index) => {
    if (index === currentChapter || index < 0 || index >= CHAPTERS.length) return;
    setTransitioning(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setTimeout(() => {
      setCurrentChapter(index);
      setTransitioning(false);
    }, 220);
  }, [currentChapter]);

  const handleNext = useCallback(() => {
    if (currentChapter < CHAPTERS.length - 1) {
      goToChapter(currentChapter + 1);
    } else {
      goToChapter(0);
    }
  }, [currentChapter, goToChapter]);

  const handlePrev = useCallback(() => {
    if (currentChapter > 0) {
      goToChapter(currentChapter - 1);
    }
  }, [currentChapter, goToChapter]);

  // Keyboard navigation (Arrow keys)
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger if user is typing in an input modal
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  // Touch Swipe navigation for iOS and mobile devices
  const touchStartXRef = React.useRef(0);
  const touchStartYRef = React.useRef(0);

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (!e.changedTouches || e.changedTouches.length === 0) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const deltaX = touchEndX - touchStartXRef.current;
    const deltaY = touchEndY - touchStartYRef.current;

    // Only trigger if horizontal swipe is dominant and exceeds 45px
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      if (deltaX < 0) {
        handleNext(); // Swiped left -> next chapter
      } else {
        handlePrev(); // Swiped right -> previous chapter
      }
    }
  };

  const handleUpdateCouple = (updatedDetails) => {
    setCouple((prev) => ({
      ...prev,
      ...updatedDetails,
    }));
  };

  const renderCurrentChapter = () => {
    switch (currentChapter) {
      case 0:
        return (
          <Hero
            couple={couple}
            hero={siteConfig.hero}
            onNext={handleNext}
            isPlayingMusic={isPlayingMusic}
            onToggleMusic={toggleMusic}
          />
        );
      case 1:
        return (
          <StoryTimeline
            storyTimeline={siteConfig.storyTimeline}
            couple={couple}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        );
      case 2:
        return (
          <MemoryGallery
            memories={siteConfig.memories}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        );
      case 3:
        return (
          <LoveLetter
            loveLetter={siteConfig.loveLetter}
            couple={couple}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        );
      case 4:
        return (
          <BabyChapter
            babyChapter={siteConfig.babyChapter}
            couple={couple}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        );
      case 5:
        return (
          <BabyLetter
            babyLetter={siteConfig.babyLetter}
            couple={couple}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        );
      case 6:
        return (
          <AnniversaryCounter
            couple={couple}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        );
      case 7:
        return (
          <FinalSection
            closing={siteConfig.closing}
            couple={couple}
            onRestart={() => goToChapter(0)}
            onPrev={handlePrev}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div
      className="app-wrapper storybook-mode"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 1. Ambient Particle & Petal Canvas */}
      <BackgroundParticles />

      {/* Background Audio Engine */}
      <AudioElement />

      {/* 2. Top Chapter Navigation Bar */}
      <Navbar
        couple={couple}
        currentChapter={currentChapter}
        onSelectChapter={goToChapter}
      />

      {/* 3. Main Active Chapter Stage */}
      <main className={`chapter-stage ${transitioning ? 'is-fading' : 'is-active'}`}>
        {renderCurrentChapter()}

        {/* Subtle romantic signature footer on story pages */}
        {currentChapter < CHAPTERS.length - 1 && (
          <footer className="chapter-end-footer">
            <div className="end-footer-divider">
              <span className="end-footer-line" />
              <span className="end-footer-symbol">❦</span>
              <span className="end-footer-line" />
            </div>
            <p className="end-footer-text">
              {couple.husband} &amp; {couple.wife} • 2nd Anniversary
            </p>
          </footer>
        )}
      </main>

      {/* 4. Bottom Unified Luxury Story Navigation Bar & Dock */}
      <ChapterControls
        currentChapter={currentChapter}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelectChapter={goToChapter}
        onOpenPersonalize={() => setIsPersonalizeOpen(true)}
        isPlayingMusic={isPlayingMusic}
        onToggleMusic={toggleMusic}
      />

      {/* Desktop Standalone Floating Utilities (Hidden on Mobile) */}
      <MusicButton
        isPlaying={isPlayingMusic}
        onToggle={toggleMusic}
        volume={volume}
        onVolumeChange={setVolume}
        isMuted={isMuted}
        onToggleMute={toggleMute}
        title={audioTitle}
      />
      <PersonalizeDrawer
        currentCouple={couple}
        onUpdateCouple={handleUpdateCouple}
        isOpen={isPersonalizeOpen}
        onClose={() => setIsPersonalizeOpen(false)}
      />
    </div>
  );
}

export default App;

