import React, { useEffect, useRef } from 'react';

/**
 * CelebrationSparkles creates a gentle, warm golden sparkle and petal shower
 * without aggressive fireworks or flashiness.
 */
export const CelebrationSparkles = ({ active = true }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    let width = (canvas.width = canvas.parentElement.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight || 500);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    const sparkles = Array.from({ length: 35 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 3 + 1,
      speedY: Math.random() * 0.4 + 0.1,
      speedX: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.7 + 0.2,
      fadeDir: Math.random() > 0.5 ? 0.006 : -0.006,
      color: Math.random() > 0.4 ? '212, 175, 55' : '232, 196, 196',
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      sparkles.forEach((s) => {
        s.y -= s.speedY;
        s.x += s.speedX;
        s.alpha += s.fadeDir;

        if (s.alpha >= 0.8) s.fadeDir = -0.006;
        if (s.alpha <= 0.1) s.fadeDir = 0.006;

        if (s.y < -10) {
          s.y = height + 10;
          s.x = Math.random() * width;
        }

        // Draw 4-point soft star / glow
        ctx.fillStyle = `rgba(${s.color}, ${Math.max(0, s.alpha)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();

        // Cross sparkle line
        ctx.strokeStyle = `rgba(${s.color}, ${Math.max(0, s.alpha * 0.5)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(s.x - s.size * 2, s.y);
        ctx.lineTo(s.x + s.size * 2, s.y);
        ctx.moveTo(s.x, s.y - s.size * 2);
        ctx.lineTo(s.x, s.y + s.size * 2);
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className="celebration-sparkles-canvas"
      aria-hidden="true"
    />
  );
};
