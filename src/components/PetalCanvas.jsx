import React, { useEffect, useRef } from 'react';

const PETAL_COLORS = [
  '#f4a21d', // Marigold amber
  '#e86a17', // Saffron orange
  '#b91c3b', // Royal rose sindoor
  '#f6d365', // Temple gold
  '#d94862', // Crimson lotus pink
];

function createGlowSprite(size = 32) {
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  const half = size / 2;
  const grad = octx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 245, 196, 1)');
  grad.addColorStop(0.35, 'rgba(255, 224, 118, 0.72)');
  grad.addColorStop(1, 'rgba(255, 210, 72, 0)');
  octx.fillStyle = grad;
  octx.fillRect(0, 0, size, size);
  return off;
}

function createSparkleSprite(size = 32) {
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  const half = size / 2;

  const glow = octx.createRadialGradient(half, half, 0, half, half, half);
  glow.addColorStop(0, 'rgba(255, 240, 170, 0.85)');
  glow.addColorStop(0.55, 'rgba(247, 208, 96, 0.25)');
  glow.addColorStop(1, 'rgba(247, 208, 96, 0)');
  octx.fillStyle = glow;
  octx.fillRect(0, 0, size, size);

  octx.fillStyle = '#fff3be';
  octx.beginPath();
  for (let i = 0; i < 4; i += 1) {
    const angle = (i * Math.PI) / 2;
    octx.lineTo(half + Math.cos(angle) * (half * 0.82), half + Math.sin(angle) * (half * 0.82));
    octx.lineTo(
      half + Math.cos(angle + Math.PI / 4) * (half * 0.22),
      half + Math.sin(angle + Math.PI / 4) * (half * 0.22)
    );
  }
  octx.closePath();
  octx.fill();
  return off;
}

export default function PetalCanvas({ burstSignal = 0, active = true }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const burstRef = useRef(burstSignal);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const glowSprite = createGlowSprite(32);
    const sparkleSprite = createSparkleSprite(32);

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let isHidden = document.hidden;

    const resize = () => {
      const isCompact = window.innerWidth <= 640;
      const dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.35 : 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const createParticle = (kind = 'petal') => {
      if (kind === 'firefly') {
        return {
          kind: 'firefly',
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32,
          vy: -(0.22 + Math.random() * 0.4),
          size: 3.5 + Math.random() * 4.5,
          rotation: 0,
          rotSpeed: 0,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.02 + Math.random() * 0.025,
          opacity: 0.55 + Math.random() * 0.4,
          life: 1,
          decay: 0,
          color: '#ffe998',
          isBurst: false,
        };
      }

      const isSparkle = kind === 'sparkle';
      const color = isSparkle
        ? '#ffe58f'
        : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];

      return {
        kind,
        x: Math.random() * width,
        y: Math.random() * -height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: isSparkle ? 0.35 + Math.random() * 0.42 : 0.72 + Math.random() * 0.95,
        size: isSparkle ? 5 + Math.random() * 5 : 5.5 + Math.random() * 5.5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.028,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.018,
        opacity: isSparkle ? 0.55 + Math.random() * 0.35 : 0.65 + Math.random() * 0.3,
        life: 1,
        decay: 0,
        color,
        isBurst: false,
      };
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const isCompact = width <= 640;
    const ambientCount = isCompact ? 14 : Math.min(36, Math.max(22, Math.floor(width / 36)));
    const initial = [];
    for (let i = 0; i < ambientCount; i += 1) {
      const kind = i % 3 === 0 ? 'firefly' : i % 2 === 0 ? 'sparkle' : 'petal';
      const p = createParticle(kind);
      p.y = Math.random() * height;
      initial.push(p);
    }
    particlesRef.current = initial;

    const drawParticle = (p) => {
      if (p.kind === 'firefly') {
        const twinkle = 0.45 + 0.55 * Math.sin(p.swayPhase * 1.8);
        const r = p.size * 2.1;
        ctx.globalAlpha = Math.max(0.08, p.opacity * twinkle);
        ctx.drawImage(glowSprite, p.x - r, p.y - r, r * 2, r * 2);
        return;
      }

      if (p.kind === 'sparkle') {
        const r = p.size * 1.5;
        ctx.globalAlpha = Math.max(0, p.opacity * p.life);
        ctx.drawImage(sparkleSprite, p.x - r, p.y - r, r * 2, r * 2);
        return;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.max(0, p.opacity * p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(
        p.size * 0.9,
        -p.size * 0.55,
        p.size * 0.75,
        p.size * 0.75,
        0,
        p.size * 0.9
      );
      ctx.bezierCurveTo(
        -p.size * 0.75,
        p.size * 0.75,
        -p.size * 0.9,
        -p.size * 0.55,
        0,
        -p.size
      );
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      if (isHidden) {
        animId = 0;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      if (active) {
        const next = [];
        const list = particlesRef.current;
        for (let i = 0; i < list.length; i += 1) {
          const p = list[i];
          p.swayPhase += p.swaySpeed;
          p.rotation += p.rotSpeed;

          if (p.isBurst) {
            p.vy += 0.06;
            p.vx *= 0.99;
            p.x += p.vx + Math.sin(p.swayPhase) * 0.3;
            p.y += p.vy;
            p.life -= p.decay;
            if (p.life > 0.03 && p.y < height + 36) {
              drawParticle(p);
              next.push(p);
            }
          } else if (p.kind === 'firefly') {
            p.x += p.vx + Math.sin(p.swayPhase) * 0.4;
            p.y += p.vy;
            if (p.y < -15) {
              p.y = height + 15;
              p.x = Math.random() * width;
            }
            if (p.x < -20) p.x = width + 20;
            if (p.x > width + 20) p.x = -20;
            drawParticle(p);
            next.push(p);
          } else {
            p.x += p.vx + Math.sin(p.swayPhase) * 0.55;
            p.y += p.vy;
            if (p.y > height + 24) {
              p.y = -20;
              p.x = Math.random() * width;
            }
            if (p.x < -30) p.x = width + 20;
            if (p.x > width + 30) p.x = -20;
            drawParticle(p);
            next.push(p);
          }
        }
        particlesRef.current = next;
      }

      animId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && animId === 0) {
        animId = window.requestAnimationFrame(tick);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    if (!isHidden) {
      animId = window.requestAnimationFrame(tick);
    }

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [active]);

  useEffect(() => {
    if (burstSignal === burstRef.current) return;
    burstRef.current = burstSignal;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const isCompact = width <= 640;
    const count = isCompact ? 34 : 62;
    const burstItems = [];

    for (let i = 0; i < count; i += 1) {
      const isSparkle = i % 3 === 0;
      const originX = width * (0.18 + Math.random() * 0.64);
      const originY = height * (0.14 + Math.random() * 0.42);
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.9 + Math.random() * 5.6;
      burstItems.push({
        kind: isSparkle ? 'sparkle' : 'petal',
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        size: isSparkle ? 5.5 + Math.random() * 5.5 : 5.5 + Math.random() * 6.5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.1,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.025 + Math.random() * 0.03,
        opacity: 0.95,
        life: 1,
        decay: 0.007 + Math.random() * 0.005,
        color: isSparkle
          ? '#ffe58f'
          : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        isBurst: true,
      });
    }
    // Cap max total particles to avoid runaway backlog on rapid taps
    const combined = [...particlesRef.current, ...burstItems];
    particlesRef.current = combined.slice(-110);
  }, [burstSignal]);

  return <canvas ref={canvasRef} className="petal-canvas" aria-hidden="true" />;
}
