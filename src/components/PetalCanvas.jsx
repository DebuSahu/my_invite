import React, { useEffect, useRef } from 'react';

const PETAL_COLORS = [
  '#f4a21d', // Marigold amber
  '#e86a17', // Saffron orange
  '#b91c3b', // Royal rose sindoor
  '#f6d365', // Temple gold
  '#d94862', // Crimson lotus pink
];

export default function PetalCanvas({ burstSignal = 0, active = true }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const burstRef = useRef(burstSignal);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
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
          vx: (Math.random() - 0.5) * 0.35,
          vy: -(0.22 + Math.random() * 0.45),
          size: 1.6 + Math.random() * 2.4,
          rotation: 0,
          rotSpeed: 0,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.02 + Math.random() * 0.03,
          opacity: 0.5 + Math.random() * 0.45,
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
        vx: (Math.random() - 0.5) * 0.5,
        vy: isSparkle ? 0.35 + Math.random() * 0.45 : 0.72 + Math.random() * 1.1,
        size: isSparkle ? 1.6 + Math.random() * 2.2 : 5.5 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.03,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.02,
        opacity: isSparkle ? 0.5 + Math.random() * 0.4 : 0.65 + Math.random() * 0.3,
        life: 1,
        decay: 0,
        color,
        isBurst: false,
      };
    };

    resize();
    window.addEventListener('resize', resize);

    const ambientCount = Math.min(54, Math.max(28, Math.floor(width / 30)));
    const initial = [];
    for (let i = 0; i < ambientCount; i += 1) {
      const kind = i % 3 === 0 ? 'firefly' : i % 2 === 0 ? 'sparkle' : 'petal';
      const p = createParticle(kind);
      p.y = Math.random() * height;
      initial.push(p);
    }
    particlesRef.current = initial;

    const drawParticle = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);

      if (p.kind === 'firefly') {
        const twinkle = 0.45 + 0.55 * Math.sin(p.swayPhase * 1.8);
        ctx.globalAlpha = Math.max(0.08, p.opacity * twinkle);
        ctx.fillStyle = p.color;
        ctx.shadowColor = '#ffd54f';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'sparkle') {
        ctx.globalAlpha = Math.max(0, p.opacity * p.life);
        ctx.fillStyle = p.color;
        ctx.shadowColor = '#f7d060';
        ctx.shadowBlur = 9;
        ctx.beginPath();
        for (let i = 0; i < 4; i += 1) {
          const angle = (i * Math.PI) / 2;
          ctx.lineTo(Math.cos(angle) * p.size * 1.9, Math.sin(angle) * p.size * 1.9);
          ctx.lineTo(
            Math.cos(angle + Math.PI / 4) * p.size * 0.55,
            Math.sin(angle + Math.PI / 4) * p.size * 0.55
          );
        }
        ctx.closePath();
        ctx.fill();
      } else {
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
      }

      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      if (active) {
        const next = [];
        for (let i = 0; i < particlesRef.current.length; i += 1) {
          const p = particlesRef.current[i];
          p.swayPhase += p.swaySpeed;
          p.rotation += p.rotSpeed;

          if (p.isBurst) {
            p.vy += 0.055;
            p.vx *= 0.992;
            p.x += p.vx + Math.sin(p.swayPhase) * 0.35;
            p.y += p.vy;
            p.life -= p.decay;
            if (p.life > 0.02 && p.y < height + 40) {
              drawParticle(p);
              next.push(p);
            }
          } else if (p.kind === 'firefly') {
            p.x += p.vx + Math.sin(p.swayPhase) * 0.45;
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
            p.x += p.vx + Math.sin(p.swayPhase) * 0.65;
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

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [active]);

  useEffect(() => {
    if (burstSignal === burstRef.current) return;
    burstRef.current = burstSignal;
    const width = window.innerWidth;
    const height = window.innerHeight;
    const burstItems = [];
    for (let i = 0; i < 76; i += 1) {
      const isSparkle = i % 3 === 0;
      const originX = width * (0.18 + Math.random() * 0.64);
      const originY = height * (0.14 + Math.random() * 0.45);
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.9 + Math.random() * 6.0;
      burstItems.push({
        kind: isSparkle ? 'sparkle' : 'petal',
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        size: isSparkle ? 2 + Math.random() * 2.5 : 6 + Math.random() * 7.5,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.1,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.025 + Math.random() * 0.03,
        opacity: 0.96,
        life: 1,
        decay: 0.0052 + Math.random() * 0.004,
        color: isSparkle
          ? '#ffe58f'
          : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        isBurst: true,
      });
    }
    particlesRef.current = [...particlesRef.current, ...burstItems];
  }, [burstSignal]);

  return <canvas ref={canvasRef} className="petal-canvas" aria-hidden="true" />;
}
