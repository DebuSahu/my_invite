import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function RoyalPortraitFrame({
  src,
  alt,
  caption,
  hindiCaption,
  variant = 'arch',
  className = '',
  kenBurns = true,
  priority = false,
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handlePointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });

  return (
    <figure
      className={`royal-portrait-frame variant-${variant} ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{
        '--tilt-rx': `${tilt.rx.toFixed(2)}deg`,
        '--tilt-ry': `${tilt.ry.toFixed(2)}deg`,
        '--glow-x': `${tilt.gx.toFixed(1)}%`,
        '--glow-y': `${tilt.gy.toFixed(1)}%`,
      }}
    >
      <div className="portrait-stage-box">
        <div className="portrait-conic-halo" aria-hidden="true" />
        <div className="portrait-aura-ring" aria-hidden="true" />
        <span className="portrait-spark spark-1" aria-hidden="true">
          ✦
        </span>
        <span className="portrait-spark spark-2" aria-hidden="true">
          ✧
        </span>

        <div className="portrait-media-window">
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : undefined}
            className={`portrait-img ${kenBurns ? 'is-ken-burns' : ''}`}
          />
          <div className="portrait-vignette" aria-hidden="true" />
          <div className="portrait-sheen-sweep" aria-hidden="true" />
          <div className="portrait-pointer-glow" aria-hidden="true" />
        </div>
      </div>

      {(caption || hindiCaption) && (
        <figcaption className="portrait-caption">
          {hindiCaption && <span className="portrait-hindi-tag">{hindiCaption}</span>}
          {caption && (
            <span className="portrait-eng-tag">
              <Sparkles size={13} />
              <span>{caption}</span>
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
