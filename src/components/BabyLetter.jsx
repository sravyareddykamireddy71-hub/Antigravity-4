import React, { useState } from 'react';
import { SparkleIcon, HeartIcon, BabyFootprintsIcon } from './Icons';

export const BabyLetter = ({ babyLetter, couple, onNext, onPrev }) => {
  const [blessingSent, setBlessingSent] = useState(false);
  const [floatingBlessings, setFloatingBlessings] = useState([]);

  const handleSendBlessing = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const newBlessing = {
      id: Date.now() + Math.random(),
      x: rect.left + rect.width / 2,
      y: rect.top,
    };

    setFloatingBlessings((prev) => [...prev, newBlessing]);
    setBlessingSent(true);

    setTimeout(() => {
      setFloatingBlessings((prev) => prev.filter((b) => b.id !== newBlessing.id));
    }, 2000);
  };

  return (
    <section id="baby-letter" className="chapter-view section-container baby-letter-section">
      <div className="section-header-wrapper">
        <span className="section-eyebrow">A Note for the Future</span>
        <h2 className="section-title">
          {babyLetter.heading || "To The Little One We're Waiting For..."}
        </h2>
      </div>

      <div className="baby-letter-card">
        {/* Top subtle baby icon aura */}
        <div className="baby-card-badge">
          <BabyFootprintsIcon size={24} className="baby-footprint-gold" />
        </div>

        <div className="baby-letter-inner-content">
          <p className="baby-letter-lead">
            You haven't arrived yet, but you are already wrapped in an ocean of love.
          </p>

          <p className="baby-letter-body">
            You are stepping into a warm home filled with genuine laughter, peaceful mornings, comforting hugs, and two extraordinary human beings — <strong>{couple.husband}</strong> and <strong>{couple.wife}</strong> — who already carry so much patience, tenderness, and boundless devotion ready to guide your every little step.
          </p>

          <p className="baby-letter-body">
            Your parents' story began two years ago with two kind souls choosing each other. And very soon, you will become the most breathtaking, cherished chapter of their lives.
          </p>

          <div className="baby-letter-signature">
            <span className="script-cursive-end">
              {babyLetter.ending || "Can't wait to meet you, little one. ♡"}
            </span>
          </div>

          {/* Interactive Send Blessing Button */}
          <div className="blessing-interaction-wrapper">
            <button
              onClick={handleSendBlessing}
              className={`btn-blessing ${blessingSent ? 'blessed' : ''}`}
            >
              <HeartIcon size={16} filled={blessingSent} className="blessing-heart-icon" />
              <span>{blessingSent ? "Blessings & Love Sent!" : "Tap to Send a Blessing to Baby"}</span>
              <SparkleIcon size={14} className="blessing-sparkle-icon" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating blessing hearts / sparkles overlay */}
      {floatingBlessings.map((b) => (
        <div
          key={b.id}
          className="floating-blessing-item"
          style={{ left: b.x, top: b.y }}
        >
          ✨ Warm Love &amp; Health Sent ✨
        </div>
      ))}

      {/* Chapter Action Buttons */}
      <div className="chapter-inline-actions">
        <button onClick={onPrev} className="btn-secondary-elegant">
          <span>← The Next Chapter</span>
        </button>
        <button onClick={onNext} className="btn-primary-elegant">
          <span>Our Milestone Numbers</span>
          <span className="btn-arrow">→</span>
        </button>
      </div>
    </section>
  );
};
