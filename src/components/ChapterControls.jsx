import React, { useState } from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  RotateCcwIcon,
  SparkleIcon,
  MusicNoteIcon,
  CloseIcon,
} from './Icons';
import { CHAPTERS } from './Navbar';

export const ChapterControls = ({
  currentChapter,
  onPrev,
  onNext,
  onSelectChapter,
  onOpenPersonalize,
  isPlayingMusic,
  onToggleMusic,
}) => {
  const [quickSheetOpen, setQuickSheetOpen] = useState(false);
  const isFirst = currentChapter === 0;
  const isLast = currentChapter === CHAPTERS.length - 1;
  const progressPercent = ((currentChapter + 1) / CHAPTERS.length) * 100;

  const handleSelectFromSheet = (index) => {
    onSelectChapter(index);
    setQuickSheetOpen(false);
  };

  return (
    <>
      <div className="chapter-controls-container">
        <div className="chapter-controls-glass">
          {/* Mobile Dock Left Action: Customize */}
          {onOpenPersonalize && (
            <button
              onClick={onOpenPersonalize}
              className="dock-tool-btn dock-personalize-btn"
              aria-label="Customize Names and Details"
              title="Customize Names"
            >
              <SparkleIcon size={18} className="dock-tool-icon" />
              <span className="dock-tool-label">Names</span>
            </button>
          )}

          {/* Previous Button */}
          <button
            onClick={onPrev}
            disabled={isFirst}
            className={`btn-chapter-nav prev ${isFirst ? 'disabled' : ''}`}
            aria-label="Previous chapter"
            title={isFirst ? "First chapter" : "Previous chapter"}
          >
            <ChevronLeftIcon size={18} className="btn-nav-icon" />
            <span className="btn-nav-label">Prev</span>
          </button>

          {/* Center Interactive Chapter Capsule */}
          <button
            onClick={() => setQuickSheetOpen(true)}
            className="chapter-capsule-trigger"
            aria-label={`Chapter ${currentChapter + 1} of ${CHAPTERS.length}: ${CHAPTERS[currentChapter].title}. Tap to browse all chapters`}
            title="Tap to jump to any chapter"
          >
            <div className="capsule-meta-row">
              <span className="capsule-num">
                {currentChapter + 1}/{CHAPTERS.length}
              </span>
              <span className="capsule-dot">•</span>
              <span className="capsule-title">
                {CHAPTERS[currentChapter].title}
              </span>
              <span className="capsule-arrow">▾</span>
            </div>

            {/* Micro Progress Bar */}
            <div className="capsule-progress-track">
              <div
                className="capsule-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </button>

          {/* Next Button */}
          <button
            onClick={onNext}
            className={`btn-chapter-nav next ${isLast ? 'restart-btn' : ''}`}
            aria-label={isLast ? "Start from beginning" : "Next chapter"}
            title={isLast ? "Restart Story" : "Go to next chapter"}
          >
            <span className="btn-nav-label">
              {isLast ? "Restart" : "Next"}
            </span>
            {isLast ? (
              <RotateCcwIcon size={17} className="btn-nav-icon restart-icon" />
            ) : (
              <ChevronRightIcon size={18} className="btn-nav-icon" />
            )}
          </button>

          {/* Mobile Dock Right Action: Music */}
          {onToggleMusic && (
            <button
              onClick={onToggleMusic}
              className={`dock-tool-btn dock-music-btn ${isPlayingMusic ? 'playing' : ''}`}
              aria-label={isPlayingMusic ? "Pause background music" : "Play soft background music"}
              title={isPlayingMusic ? "Music Playing (Tap to Pause)" : "Play Music"}
            >
              <MusicNoteIcon size={18} className="dock-tool-icon" />
              {isPlayingMusic ? (
                <div className="dock-wave-bars">
                  <span className="dock-wave" />
                  <span className="dock-wave" />
                  <span className="dock-wave" />
                </div>
              ) : (
                <span className="dock-tool-label">Music</span>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Chapter Quick Switcher Modal / Bottom Sheet */}
      {quickSheetOpen && (
        <div
          className="chapter-sheet-overlay"
          onClick={() => setQuickSheetOpen(false)}
        >
          <div
            className="chapter-sheet-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sheet-handle-bar" />

            <div className="sheet-header">
              <div>
                <h3 className="sheet-title">Chapters &amp; Milestones</h3>
                <p className="sheet-subtitle">Select a moment to jump right in</p>
              </div>
              <button
                className="sheet-close-btn"
                onClick={() => setQuickSheetOpen(false)}
                aria-label="Close chapter menu"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className="sheet-chapters-list">
              {CHAPTERS.map((ch, idx) => (
                <button
                  key={ch.id}
                  onClick={() => handleSelectFromSheet(idx)}
                  className={`sheet-chapter-item ${currentChapter === idx ? 'active' : ''} ${idx < currentChapter ? 'passed' : ''}`}
                >
                  <div className="sheet-item-left">
                    <span className="sheet-item-num">{idx + 1}</span>
                    <div className="sheet-item-info">
                      <span className="sheet-item-label">{ch.label}</span>
                      <span className="sheet-item-title">{ch.title}</span>
                    </div>
                  </div>
                  {currentChapter === idx ? (
                    <span className="sheet-item-active-tag">Current</span>
                  ) : (
                    <ChevronRightIcon size={16} className="sheet-item-arrow" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

