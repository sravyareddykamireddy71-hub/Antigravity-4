import React, { useState, useEffect, useCallback } from 'react';
import { ChevronLeftIcon, ChevronRightIcon, HeartIcon } from './Icons';
import { getAssetUrl } from '../utils/assets';

export const MemoryGallery = ({ memories, onNext, onPrev }) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);

  const handlePhotoClick = (index) => {
    if (activePhotoIndex === index) {
      // Tapping the already centered picture closes it
      setActivePhotoIndex(null);
    } else {
      // Aligns the selected picture in the center
      setActivePhotoIndex(index);
    }
  };

  const handleClose = () => {
    setActivePhotoIndex(null);
  };

  const showPrev = useCallback((e) => {
    e?.stopPropagation();
    setActivePhotoIndex((prev) => (prev === 0 ? memories.length - 1 : prev - 1));
  }, [memories.length]);

  const showNext = useCallback((e) => {
    e?.stopPropagation();
    setActivePhotoIndex((prev) => (prev === memories.length - 1 ? 0 : prev + 1));
  }, [memories.length]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePhotoIndex, showPrev, showNext]);

  return (
    <section id="memories" className="chapter-view section-container gallery-section">
      <div className="section-header-wrapper">
        <span className="section-eyebrow">A Timeless Keepsake</span>
        <h2 className="section-title">Little Moments, Big Memories</h2>
        <p className="section-subtitle">
          {activePhotoIndex !== null
            ? "Tapped picture aligned in center. Tap the picture again to close."
            : "Tap on any memory to bring it into the center view."}
        </p>
      </div>

      {/* STATE A: ACTIVE CENTERED PHOTO SHOWCASE (When a picture is tapped) */}
      {activePhotoIndex !== null ? (
        <div className="centered-showcase-container">
          {/* Main Centered Large Photo Card (Tap to close) */}
          <div
            className="centered-photo-card"
            onClick={() => handlePhotoClick(activePhotoIndex)}
            title="Tap to close"
          >
            {/* Top Close Badge */}
            <div className="centered-close-badge">
              <span>✕ Tap Picture to Close</span>
            </div>

            {/* Previous Photo Button */}
            <button
              onClick={showPrev}
              className="showcase-nav-btn prev"
              aria-label="Previous photo"
              title="Previous photo"
            >
              <ChevronLeftIcon size={24} />
            </button>

            {/* Next Photo Button */}
            <button
              onClick={showNext}
              className="showcase-nav-btn next"
              aria-label="Next photo"
              title="Next photo"
            >
              <ChevronRightIcon size={24} />
            </button>

            {/* Centered Image Frame */}
            <div className="centered-image-frame">
              <img
                src={getAssetUrl(memories[activePhotoIndex].image)}
                alt={memories[activePhotoIndex].caption}
                className="centered-img"
              />
            </div>

            {/* Photo Details & Romantic Caption */}
            <div className="centered-photo-details">
              <div className="centered-meta-badge">
                <span className="centered-counter">
                  Photo {activePhotoIndex + 1} of {memories.length}
                </span>
                <span className="meta-dot">•</span>
                <span className="centered-category">
                  {memories[activePhotoIndex].category}
                </span>
              </div>

              <h3 className="centered-caption-title">
                "{memories[activePhotoIndex].caption}"
              </h3>

              <div className="centered-tap-hint-pill">
                <HeartIcon size={14} className="view-heart-icon" />
                <span>Tap anywhere on picture to close &amp; view grid ✕</span>
              </div>
            </div>
          </div>

          {/* Quick Select Thumbnails Ribbon Below */}
          <div className="showcase-thumbnails-strip">
            <span className="strip-title">Jump to Memory:</span>
            <div className="strip-items-row">
              {memories.map((m, idx) => (
                <button
                  key={m.id || idx}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePhotoIndex(idx);
                  }}
                  className={`strip-thumb-btn ${activePhotoIndex === idx ? 'active' : ''}`}
                  title={m.caption}
                >
                  <img src={getAssetUrl(m.image)} alt={m.caption} className="strip-thumb-img" />
                </button>
              ))}
            </div>
          </div>

          {/* Return to Grid Button */}
          <div className="showcase-return-btn-row">
            <button onClick={handleClose} className="btn-show-grid">
              <span>⊞ Show All Memories Grid</span>
            </button>
          </div>
        </div>
      ) : (
        /* STATE B: FULL ASYMMETRIC MASONRY GRID (Default view) */
        <div className="gallery-masonry-grid">
          {memories.map((photo, index) => (
            <div
              key={photo.id || index}
              className={`gallery-card-item span-${photo.span || 'normal'}`}
              onClick={() => handlePhotoClick(index)}
              title="Tap to align in center"
            >
              <div className="gallery-img-wrapper">
                <img
                  src={getAssetUrl(photo.image)}
                  alt={photo.caption}
                  className="gallery-img"
                  loading="lazy"
                />
                <div className="gallery-hover-overlay">
                  <span className="gallery-category-pill">{photo.category || "Memory"}</span>
                  <p className="gallery-photo-caption">{photo.caption}</p>
                  <div className="gallery-view-hint">
                    <HeartIcon size={14} className="view-heart-icon" />
                    <span>Tap to view in center</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Chapter Action Buttons */}
      <div className="chapter-inline-actions">
        <button onClick={onPrev} className="btn-secondary-elegant">
          <span>← Our Story</span>
        </button>
        <button onClick={onNext} className="btn-primary-elegant">
          <span>Read Love Letter</span>
          <span className="btn-arrow">→</span>
        </button>
      </div>
    </section>
  );
};
