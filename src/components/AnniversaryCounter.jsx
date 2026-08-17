import React, { useState, useEffect } from 'react';
import { SparkleIcon, HeartIcon } from './Icons';

export const AnniversaryCounter = ({ couple, onNext, onPrev }) => {
  const [timeTogether, setTimeTogether] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalDays: 0,
  });

  const [animatedDays, setAnimatedDays] = useState(0);

  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(couple.weddingDate || '2024-08-23').getTime();
      const now = new Date().getTime();
      const difference = Math.max(0, now - start);

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeTogether({
        days,
        hours,
        minutes,
        seconds,
        totalDays: days,
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [couple.weddingDate]);

  // Count up animation upon entering chapter
  useEffect(() => {
    if (timeTogether.totalDays > 0) {
      let start = 0;
      const end = timeTogether.totalDays;
      const duration = 1200; // ms
      const stepTime = 20;
      const totalSteps = duration / stepTime;
      const increment = end / totalSteps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setAnimatedDays(end);
          clearInterval(timer);
        } else {
          setAnimatedDays(Math.floor(start));
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [timeTogether.totalDays]);

  return (
    <section id="counter" className="chapter-view section-container counter-section">
      <div className="section-header-wrapper">
        <span className="section-eyebrow">Milestones of Togetherness</span>
        <h2 className="section-title">2 Years of Us</h2>
      </div>

      <div className="counter-main-card">
        {/* Grand Total Days Counter */}
        <div className="counter-hero-stat">
          <div className="counter-big-number">
            <span className="number-glow">
              {animatedDays || timeTogether.totalDays}
            </span>
            <span className="plus-sign">+</span>
          </div>
          <p className="counter-sub-line">
            days of love, laughter &amp; cherished memories
          </p>
        </div>

        {/* Real-time breakdown grid */}
        <div className="counter-units-grid">
          <div className="unit-card">
            <span className="unit-value">{timeTogether.days}</span>
            <span className="unit-label">Days</span>
          </div>
          <div className="unit-card">
            <span className="unit-value">{String(timeTogether.hours).padStart(2, '0')}</span>
            <span className="unit-label">Hours</span>
          </div>
          <div className="unit-card">
            <span className="unit-value">{String(timeTogether.minutes).padStart(2, '0')}</span>
            <span className="unit-label">Minutes</span>
          </div>
          <div className="unit-card">
            <span className="unit-value live-seconds">{String(timeTogether.seconds).padStart(2, '0')}</span>
            <span className="unit-label">Seconds</span>
          </div>
        </div>

        {/* Meaningful milestone cards */}
        <div className="milestone-facts-row">
          <div className="fact-item">
            <HeartIcon size={18} className="fact-icon gold" />
            <div className="fact-text">
              <strong>730+ Sunrises</strong>
              <span>Greeted hand in hand</span>
            </div>
          </div>

          <div className="fact-item">
            <SparkleIcon size={18} className="fact-icon rose" />
            <div className="fact-text">
              <strong>Countless Smiles</strong>
              <span>Shared across two years</span>
            </div>
          </div>

          <div className="fact-item">
            <span className="fact-symbol">🌱</span>
            <div className="fact-text">
              <strong>1 Sweet Miracle</strong>
              <span>Joining the story soon</span>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter Action Buttons */}
      <div className="chapter-inline-actions">
        <button onClick={onPrev} className="btn-secondary-elegant">
          <span>← Letter to Baby</span>
        </button>
        <button onClick={onNext} className="btn-primary-elegant">
          <span>Forever &amp; Always ✨</span>
          <span className="btn-arrow">→</span>
        </button>
      </div>
    </section>
  );
};
