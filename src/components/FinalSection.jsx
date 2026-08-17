import React from 'react';
import { CelebrationSparkles } from './CelebrationSparkles';
import { SparkleIcon, HeartIcon } from './Icons';
import { getAssetUrl } from '../utils/assets';

export const FinalSection = ({ closing, couple, onRestart, onPrev }) => {
  return (
    <section id="forever" className="chapter-view final-section-container">
      {/* Background cinematic photograph with soft warm overlay */}
      <div
        className="final-bg-image"
        style={{ backgroundImage: `url(${getAssetUrl(closing.photo)})` }}
      />
      <div className="final-overlay-scrim" />

      {/* Gentle Celebration sparkles overlay */}
      <CelebrationSparkles active={true} />

      <div className="final-content-card">
        <div className="final-badge-icon">
          <HeartIcon size={24} filled className="rose-gold-heart" />
        </div>

        {/* Poetic Reflections */}
        <div className="final-poetic-lines">
          {closing.lines.map((line, idx) => (
            <p key={idx} className={`poetic-line ${idx === closing.lines.length - 1 ? 'accent-adventure' : ''}`}>
              {line}
            </p>
          ))}
        </div>

        <div className="final-divider-ornament">
          <span className="ornament-line" />
          <SparkleIcon size={18} className="gold-accent" />
          <span className="ornament-line" />
        </div>

        {/* Anniversary Dedication */}
        <h2 className="final-anniversary-title">
          {closing.anniversaryGreeting || "Happy 2nd Anniversary ❤️"}
        </h2>

        <h3 className="final-couple-names">
          {couple.husband} &amp; {couple.wife}
        </h3>

        {/* Author / Sender Signature */}
        <div className="final-signature-container">
          <p className="final-author-sign">
            {couple.authorSignature}
          </p>
        </div>

        {/* Final Blessing */}
        <div className="final-blessing-banner">
          <p className="final-blessing-text">
            {closing.finalBlessing || "Here's to forever... and to the little love joining you along the way. ✨"}
          </p>
        </div>

        {/* Chapter Actions: Back / Restart */}
        <div className="chapter-inline-actions final-actions-row">
          <button onClick={onPrev} className="btn-secondary-elegant">
            <span>← Milestones</span>
          </button>
          <button onClick={onRestart} className="btn-primary-elegant">
            <span>Start Over from Beginning</span>
            <span className="btn-arrow">↺</span>
          </button>
        </div>
      </div>
    </section>
  );
};
