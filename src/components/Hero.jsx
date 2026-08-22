import React from 'react';
import { BotanicalBranch, SparkleIcon, MusicNoteIcon } from './Icons';
import { getAssetUrl } from '../utils/assets';

export const Hero = ({ couple, hero, onNext, isPlayingMusic, onToggleMusic }) => {
  const handleStartStory = () => {
    if (!isPlayingMusic && onToggleMusic) {
      onToggleMusic();
    }
    onNext();
  };

  return (
    <section id="hero" className="chapter-view hero-section">
      {/* Decorative Botanical Corner Accents */}
      <div className="botanical-corner top-left" aria-hidden="true">
        <BotanicalBranch size={100} className="botanical-svg" />
      </div>
      <div className="botanical-corner top-right" aria-hidden="true">
        <BotanicalBranch size={100} className="botanical-svg flip-x" />
      </div>

      {/* Gentle Radial Glow Atmosphere */}
      <div className="hero-glow-aura" aria-hidden="true" />

      <div className="hero-content-wrapper">
        {/* Intro Badge */}
        <div className="hero-badge animate-fade-in">
          <SparkleIcon size={14} className="gold-accent" />
          <span className="badge-text">{hero.tagline || "Two Years of Us"}</span>
          <SparkleIcon size={14} className="gold-accent" />
        </div>

        {/* Couple Names in Grand Serif */}
        <h1 className="hero-title animate-title">
          <span className="name-partner">{couple.husband}</span>
          <span className="ampersand">&amp;</span>
          <span className="name-partner">{couple.wife}</span>
        </h1>

        {/* Subtitles */}
        <p className="hero-subtitle animate-subtitle">
          {hero.subtitle || "Two beautiful years of love, laughter, and memories..."}
        </p>

        <p className="hero-new-chapter animate-new-chapter">
          <span className="script-accent">And now,</span> a beautiful new chapter begins.
        </p>

        {/* Date & Milestone Badge */}
        <div className="hero-date-badge animate-date">
          <span className="calendar-date">{couple.formattedWeddingDate || couple.weddingDate}</span>
          <span className="date-separator">•</span>
          <span className="milestone-text">Celebrating 2 Years</span>
        </div>

        {/* Framed Couple Photograph */}
        <div className="hero-photo-frame-container animate-photo-scale">
          <div className="photo-outer-halo" />
          <div className="photo-arch-frame">
            <img
              src={getAssetUrl(hero.mainPhoto)}
              alt={`${couple.husband} & ${couple.wife}`}
              className="hero-main-img"
              loading="eager"
            />
            <div className="photo-glass-overlay">
              <span className="photo-floating-caption">{hero.photoCaption}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="hero-actions animate-actions">
          <button onClick={handleStartStory} className="btn-primary-elegant">
            <span>Begin Our Story</span>
            <span className="btn-arrow">→</span>
          </button>
          {onToggleMusic && (
            <button
              onClick={onToggleMusic}
              className={`btn-hero-music-pill ${isPlayingMusic ? 'active' : ''}`}
              title={isPlayingMusic ? "Pause Music" : "Play Romantic Music"}
              aria-label={isPlayingMusic ? "Pause Music" : "Play Romantic Music"}
            >
              <MusicNoteIcon size={16} />
              <span>{isPlayingMusic ? "Music Playing ♪" : "Play Music ♪"}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
