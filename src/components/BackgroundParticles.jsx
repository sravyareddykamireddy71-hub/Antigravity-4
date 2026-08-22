import React, { useEffect, useRef } from 'react';

/**
 * BackgroundParticles creates a slow, dreamy atmosphere with subtle
 * glowing champagne light motes, tiny stars, and gentle drifting petals.
 */
export const BackgroundParticles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle classes: Glow Motes & Soft Petals
    const particleCount = window.innerWidth < 768 ? 24 : 45;
    const particles = [];

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(init = false) {
        this.x = Math.random() * width;
        this.y = init ? Math.random() * height : height + 10;
        this.type = Math.random() > 0.4 ? 'mote' : 'petal'; // 60% motes, 40% soft petals
        this.size = this.type === 'mote' ? Math.random() * 2.5 + 1 : Math.random() * 5 + 3;
        this.speedY = (Math.random() * 0.4 + 0.15) * -1; // Slow floating upwards
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.4 + 0.15;
        this.fadeSpeed = Math.random() * 0.005 + 0.002;
        this.fadingIn = true;
        this.angle = Math.random() * Math.PI * 2;
        this.angularSpeed = (Math.random() - 0.5) * 0.02;

        // Soft pastel colors: Gold / Rose / Sage / Ivory
        const colors = [
          'rgba(212, 175, 55, ',   // Gold
          'rgba(232, 196, 196, ',  // Blush Rose
          'rgba(244, 227, 222, ',  // Soft Peach
          'rgba(221, 230, 219, ',  // Sage green
          'rgba(255, 250, 240, ',  // Floral Ivory
        ];
        this.baseColor = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.angle) * 0.2;
        this.angle += this.angularSpeed;

        if (this.fadingIn) {
          this.opacity += this.fadeSpeed;
          if (this.opacity >= 0.55) this.fadingIn = false;
        } else {
          this.opacity -= this.fadeSpeed;
          if (this.opacity <= 0.05) this.fadingIn = true;
        }

        if (this.y < -20 || this.x < -20 || this.x > width + 20) {
          this.reset();
        }
      }

      draw(c) {
        c.save();
        c.translate(this.x, this.y);
        c.rotate(this.angle);

        if (this.type === 'mote') {
          // Soft glowing circular mote
          const grad = c.createRadialGradient(0, 0, 0, 0, 0, this.size * 2);
          grad.addColorStop(0, `${this.baseColor}${this.opacity})`);
          grad.addColorStop(0.5, `${this.baseColor}${this.opacity * 0.4})`);
          grad.addColorStop(1, `${this.baseColor}0)`);
          c.fillStyle = grad;
          c.beginPath();
          c.arc(0, 0, this.size * 2, 0, Math.PI * 2);
          c.fill();
        } else {
          // Delicate floating petal silhouette
          c.fillStyle = `${this.baseColor}${this.opacity * 0.75})`;
          c.beginPath();
          c.moveTo(0, -this.size);
          c.quadraticCurveTo(this.size * 0.8, 0, 0, this.size);
          c.quadraticCurveTo(-this.size * 0.8, 0, 0, -this.size);
          c.fill();
        }

        c.restore();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw(ctx);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particles-canvas"
      aria-hidden="true"
    />
  );
};
