import React, { useEffect, useRef } from 'react';
import { MoonStarsIcon, SparkleIcon, BabyFootprintsIcon } from './Icons';

export const BabyChapter = ({ babyChapter, couple, onNext, onPrev }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;

    let width = (canvas.width = canvas.parentElement.offsetWidth || 500);
    let height = (canvas.height = canvas.parentElement.offsetHeight || 380);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    let t = 0;
    // Ambient stars background
    const stars = Array.from({ length: 35 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.5,
      twinkleSpeed: Math.random() * 0.03 + 0.01,
      alpha: Math.random() * 0.6 + 0.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      t += 0.02;

      // Draw background twinkling stars
      stars.forEach((s) => {
        const flicker = s.alpha + Math.sin(t * 2 + s.x) * 0.25;
        ctx.fillStyle = `rgba(230, 202, 101, ${Math.max(0.1, flicker)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      });

      const centerX = width / 2;
      const centerY = height / 2;

      // Calculate positions of the two parent celestial particles
      const orbitRadiusX = Math.min(width * 0.22, 110);
      const orbitRadiusY = Math.min(height * 0.18, 50);

      const p1X = centerX + Math.cos(t * 0.8) * orbitRadiusX;
      const p1Y = centerY + Math.sin(t * 0.8) * orbitRadiusY;

      const p2X = centerX - Math.cos(t * 0.8) * orbitRadiusX;
      const p2Y = centerY - Math.sin(t * 0.8) * orbitRadiusY;

      // Calculate position of the third tiny baby particle
      // Gently floating in the center with a gentle heartbeat pulse
      const pulse = Math.sin(t * 1.6) * 0.15 + 1;
      const babyX = centerX + Math.sin(t * 0.4) * 15;
      const babyY = centerY + Math.cos(t * 0.5) * 12;

      // Draw delicate golden stardust connecting lines
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.18)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);

      ctx.beginPath();
      ctx.moveTo(p1X, p1Y);
      ctx.lineTo(babyX, babyY);
      ctx.lineTo(p2X, p2Y);
      ctx.stroke();

      ctx.setLineDash([]); // Reset dash

      // Soft center glowing aura
      const centerGlow = ctx.createRadialGradient(babyX, babyY, 2, babyX, babyY, 90 * pulse);
      centerGlow.addColorStop(0, 'rgba(230, 202, 101, 0.25)');
      centerGlow.addColorStop(0.5, 'rgba(216, 142, 144, 0.1)');
      centerGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = centerGlow;
      ctx.beginPath();
      ctx.arc(babyX, babyY, 90 * pulse, 0, Math.PI * 2);
      ctx.fill();

      // Function to draw a glowing celestial point
      const drawGlowingStar = (x, y, radius, color, label) => {
        // Outer halo
        const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 3.5);
        glow.addColorStop(0, color.replace(')', ', 0.8)').replace('rgb', 'rgba'));
        glow.addColorStop(0.5, color.replace(')', ', 0.25)').replace('rgb', 'rgba'));
        glow.addColorStop(1, color.replace(')', ', 0)').replace('rgb', 'rgba'));
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x, y, radius * 3.5, 0, Math.PI * 2);
        ctx.fill();

        // Core
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Label
        if (label) {
          ctx.font = '11px "Plus Jakarta Sans", sans-serif';
          ctx.fillStyle = 'rgba(100, 70, 70, 0.75)';
          ctx.textAlign = 'center';
          ctx.fillText(label, x, y + radius + 16);
        }
      };

      // Draw Husband & Wife stars
      drawGlowingStar(p1X, p1Y, 5.5, 'rgb(186, 120, 122)', couple.husband);
      drawGlowingStar(p2X, p2Y, 5.5, 'rgb(197, 160, 89)', couple.wife);

      // Draw Baby Miracle star
      drawGlowingStar(babyX, babyY, 3.8 * pulse, 'rgb(240, 215, 120)', 'Little Miracle');

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
    };
  }, [couple.husband, couple.wife]);

  return (
    <section id="next-chapter" className="chapter-view section-container baby-chapter-section">
      <div className="baby-ambient-glow" aria-hidden="true" />

      {/* Header */}
      <div className="section-header-wrapper baby-header">
        <div className="baby-icon-badge">
          <MoonStarsIcon size={26} className="moon-stars-svg" />
        </div>
        <span className="baby-eyebrow">
          {babyChapter.subheading || "A Little Love Is On The Way"}
        </span>
        <h2 className="section-title baby-main-title">
          {babyChapter.heading || "And Then Came the Most Beautiful Chapter..."}
        </h2>
      </div>

      {/* Centerpiece Showcase */}
      <div className="baby-journey-card">
        {/* Symbolic Celestial Animation Canvas */}
        <div className="baby-canvas-wrapper">
          <canvas ref={canvasRef} className="baby-constellation-canvas" />
          <div className="canvas-footnote">
            <SparkleIcon size={14} className="gold-accent" />
            <span>Two hearts softly making room for three</span>
          </div>
        </div>

        {/* Emotional Text block */}
        <div className="baby-text-block">
          <div className="two-to-three-display">
            <span className="count-step">{babyChapter.quote1 || "From being two..."}</span>
            <span className="count-arrow">⟶</span>
            <span className="count-step highlight">{babyChapter.quote2 || "to becoming three."}</span>
          </div>

          <h3 className="baby-adventure-tagline">
            "{babyChapter.tagline || "Your greatest adventure is just beginning."}"
          </h3>

          <p className="baby-subtext">
            {babyChapter.details || "A soft little heartbeat, tiny footsteps in the making, and a love that multiplied in the gentlest way."}
          </p>

          <div className="baby-season-pill">
            <BabyFootprintsIcon size={16} className="pill-baby-icon" />
            <span className="pill-text">
              {couple.babyDueSeason ? `Expected ${couple.babyDueSeason}` : "A Little Blessing Awaited"}
            </span>
          </div>
        </div>
      </div>

      {/* Chapter Action Buttons */}
      <div className="chapter-inline-actions">
        <button onClick={onPrev} className="btn-secondary-elegant">
          <span>← Love Letter</span>
        </button>
        <button onClick={onNext} className="btn-primary-elegant">
          <span>To The Little One</span>
          <span className="btn-arrow">→</span>
        </button>
      </div>
    </section>
  );
};
