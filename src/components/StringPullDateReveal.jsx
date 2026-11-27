import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { CalendarHeart, ChevronDown, MapPin, RotateCcw, Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

const PULL_THRESHOLD = 72;
const MAX_PULL_Y = 112;
const BASE_CORD_LEN = 46;

const BURST_SPARKS = Array.from({ length: 24 }, (_, idx) => {
  const angle = (idx / 24) * Math.PI * 2;
  const radius = 54 + (idx % 4) * 24;
  return {
    id: idx,
    tx: `${Math.round(Math.cos(angle) * radius)}px`,
    ty: `${Math.round(Math.sin(angle) * radius * 0.72)}px`,
    delay: `${(idx % 5) * 32}ms`,
    char: ['✦', '✿', '❖', '✧'][idx % 4],
  };
});

export default function StringPullDateReveal({ onRevealDates }) {
  const uid = useId().replace(/:/g, '');
  const { wedding, reception } = WEDDING_DATA.dates;

  const [pullOffset, setPullOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoPulling, setIsAutoPulling] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleRef = useRef(null);
  const animRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    curX: 0,
    curY: 0,
    moved: false,
  });

  const stopAnim = useCallback(() => {
    if (animRef.current !== null) {
      window.cancelAnimationFrame(animRef.current);
      animRef.current = null;
    }
  }, []);

  useEffect(() => stopAnim, [stopAnim]);

  const completeReveal = useCallback(() => {
    stopAnim();
    dragStateRef.current.active = false;
    setIsDragging(false);
    setIsAutoPulling(false);
    setPullOffset({ x: 0, y: 0 });
    setIsRevealed(true);
    setBurstKey((prev) => prev + 1);
    if (onRevealDates) {
      onRevealDates();
    }
  }, [onRevealDates, stopAnim]);

  const springBack = useCallback(() => {
    stopAnim();
    let curX = dragStateRef.current.curX;
    let curY = dragStateRef.current.curY;
    let vx = 0;
    let vy = 0;

    const tick = () => {
      vx = (vx - curX * 0.24) * 0.74;
      vy = (vy - curY * 0.24) * 0.74;
      curX += vx;
      curY += vy;

      if (Math.abs(curX) < 0.4 && Math.abs(curY) < 0.4 && Math.abs(vy) < 0.35) {
        dragStateRef.current.curX = 0;
        dragStateRef.current.curY = 0;
        setPullOffset({ x: 0, y: 0 });
        animRef.current = null;
        return;
      }

      dragStateRef.current.curX = curX;
      dragStateRef.current.curY = curY;
      setPullOffset({ x: curX, y: Math.max(0, curY) });
      animRef.current = window.requestAnimationFrame(tick);
    };

    animRef.current = window.requestAnimationFrame(tick);
  }, [stopAnim]);

  // Animated auto-pull for tap/click or keyboard Enter/Space accessibility
  const runAnimatedPullReveal = useCallback(() => {
    if (isRevealed || isAutoPulling) return;
    stopAnim();
    setIsAutoPulling(true);
    const startTs = performance.now();
    const duration = 420;

    const step = (now) => {
      const p = Math.min(1, (now - startTs) / duration);
      // Cubic ease-in-out with slight tug feel
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      const y = eased * (PULL_THRESHOLD + 12);
      dragStateRef.current.curY = y;
      setPullOffset({ x: Math.sin(p * Math.PI) * 3, y });

      if (p < 1) {
        animRef.current = window.requestAnimationFrame(step);
      } else {
        completeReveal();
      }
    };

    animRef.current = window.requestAnimationFrame(step);
  }, [completeReveal, isAutoPulling, isRevealed, stopAnim]);

  const handlePointerDown = (e) => {
    if (isRevealed || isAutoPulling) return;
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    stopAnim();

    if (handleRef.current && handleRef.current.setPointerCapture) {
      try {
        handleRef.current.setPointerCapture(e.pointerId);
      } catch {
        // Ignore synthetic capture failures
      }
    }

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      curX: 0,
      curY: 0,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const st = dragStateRef.current;
    if (!st.active || st.pointerId !== e.pointerId || isRevealed) return;

    const rawDy = e.clientY - st.startY;
    const rawDx = e.clientX - st.startX;

    if (Math.hypot(rawDx, rawDy) > 6) {
      st.moved = true;
    }

    // Rubber-band resistance after reaching threshold
    let dy = Math.max(0, rawDy);
    if (dy > PULL_THRESHOLD) {
      const extra = dy - PULL_THRESHOLD;
      dy = Math.min(MAX_PULL_Y, PULL_THRESHOLD + extra * 0.55);
    }
    const dx = Math.max(-28, Math.min(28, rawDx * 0.45));

    st.curX = dx;
    st.curY = dy;
    setPullOffset({ x: dx, y: dy });

    if (dy >= PULL_THRESHOLD) {
      completeReveal();
    }
  };

  const handlePointerUpOrCancel = (e) => {
    const st = dragStateRef.current;
    if (!st.active || st.pointerId !== e.pointerId) return;
    st.active = false;
    setIsDragging(false);

    if (isRevealed) return;

    // A quick tap/click runs the animated downward pull so mobile & desktop clicks feel rewarding too
    if (!st.moved && st.curY < 10) {
      runAnimatedPullReveal();
      return;
    }

    if (st.curY >= PULL_THRESHOLD) {
      completeReveal();
    } else {
      springBack();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      runAnimatedPullReveal();
    }
  };

  const handleReplay = () => {
    stopAnim();
    dragStateRef.current.active = false;
    dragStateRef.current.curX = 0;
    dragStateRef.current.curY = 0;
    setPullOffset({ x: 0, y: 0 });
    setIsRevealed(false);
    setIsAutoPulling(false);
  };

  const progress = Math.min(1, pullOffset.y / PULL_THRESHOLD);
  const cordEndX = 50 + pullOffset.x;
  const cordEndY = 10 + BASE_CORD_LEN + pullOffset.y;
  const ctrlX = 50 + pullOffset.x * 0.35;
  const ctrlY = 10 + (BASE_CORD_LEN + pullOffset.y) * 0.48;
  const tiltDeg = Math.max(-18, Math.min(18, -pullOffset.x * 0.45));
  const svgHeight = Math.round(BASE_CORD_LEN + 50 + pullOffset.y);

  return (
    <div
      className={`string-reveal-stage ${isRevealed ? 'is-revealed' : ''} ${
        isDragging || isAutoPulling ? 'is-pulling' : ''
      }`}
    >
      {/* Revealed Festive Sparkle Burst */}
      {burstKey > 0 && (
        <div key={burstKey} className="reveal-spark-burst" aria-hidden="true">
          {BURST_SPARKS.map((sp) => (
            <span
              key={sp.id}
              className="burst-spark-item"
              style={{
                '--tx': sp.tx,
                '--ty': sp.ty,
                animationDelay: sp.delay,
              }}
            >
              {sp.char}
            </span>
          ))}
        </div>
      )}

      {/* Sacred Date Scroll Box */}
      <div className="muhurat-scroll-box">
        <div className="scroll-fairy-lights" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <span
              key={i}
              className="scroll-fairy-bulb"
              style={{ animationDelay: `${i * 0.24}s` }}
            />
          ))}
        </div>

        <div className="scroll-top-bar">
          <span className="scroll-eyebrow">॥ शुभ लग्न एवं विवाह तिथि ॥</span>
          <span className="scroll-sub-tag">Auspicious Shubh Muhurat</span>
        </div>

        <div className="scroll-viewport">
          {/* Revealed Illuminated Dates Plaque (always rendered underneath, animated on unveil) */}
          <div className="revealed-dates-card" aria-hidden={!isRevealed}>
            <div className="hero-dates-ribbon revealed-ribbon">
              <div className="ribbon-date-item">
                <CalendarHeart size={20} />
                <div>
                  <span className="ribbon-label">Shubh Vivah • शुभ विवाह</span>
                  <strong>{wedding.fullDate}</strong>
                </div>
              </div>
              <span className="ribbon-sep" aria-hidden="true">
                ✦
              </span>
              <div className="ribbon-date-item">
                <CalendarHeart size={20} />
                <div>
                  <span className="ribbon-label">Grand Reception • आशीर्वाद</span>
                  <strong>{reception.fullDate}</strong>
                  <span className="ribbon-venue-sub">
                    <MapPin size={12} /> {reception.venueFull}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Left & Right Velvet Zari Seal Doors Overlay (slide apart on pull!) */}
          <div
            className="scroll-curtain-cover"
            aria-hidden={isRevealed}
            style={{
              '--pull-gap': `${Math.round(progress * 14)}px`,
              '--pull-glow': progress,
            }}
          >
            <div className="curtain-half curtain-left">
              <span className="curtain-zari-trim" />
              <span className="curtain-text">Shubh Vivah</span>
            </div>

            <div className="curtain-center-seal">
              <span className="wax-seal-halo" aria-hidden="true" />
              <div className="wax-seal-coin">
                <Sparkles size={15} />
                <span>शुभ तिथि</span>
              </div>
            </div>

            <div className="curtain-half curtain-right">
              <span className="curtain-zari-trim" />
              <span className="curtain-text">Reception</span>
            </div>
          </div>
        </div>

        {/* Interactive Hanging Sacred String (Dori) & Golden Pearl Latkan Tassel */}
        {!isRevealed && (
          <div className="dori-pull-zone">
            <div
              ref={handleRef}
              role="button"
              tabIndex={0}
              aria-label="Pull down the sacred golden string or tap to reveal the wedding and reception dates"
              className={`dori-interactive-handle ${isDragging ? 'is-grabbed' : ''} ${
                isAutoPulling ? 'is-auto' : ''
              }`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUpOrCancel}
              onPointerCancel={handlePointerUpOrCancel}
              onKeyDown={handleKeyDown}
            >
              {/* Dynamic Quadratic SVG Mauli Thread + Ornate Gold-Pearl Latkan */}
              <svg
                className="dori-cord-svg"
                width="100"
                height={svgHeight}
                viewBox={`0 0 100 ${svgHeight}`}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`goldCap-${uid}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fff4be" />
                    <stop offset="55%" stopColor="#eab747" />
                    <stop offset="100%" stopColor="#9c620b" />
                  </linearGradient>
                  <linearGradient id={`crimsonSilk-${uid}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#d92242" />
                    <stop offset="100%" stopColor="#6c071b" />
                  </linearGradient>
                </defs>

                {/* Top Brass Ring Anchored Under Scroll */}
                <circle
                  cx="50"
                  cy="9"
                  r="6"
                  fill="none"
                  stroke={`url(#goldCap-${uid})`}
                  strokeWidth="2.6"
                />

                {/* Shadow behind Mauli cord */}
                <path
                  d={`M 50 13 Q ${ctrlX} ${ctrlY} ${cordEndX} ${cordEndY}`}
                  fill="none"
                  stroke="rgba(0,0,0,0.45)"
                  strokeWidth="5.2"
                  strokeLinecap="round"
                />
                {/* Sacred Crimson Mauli Base Cord */}
                <path
                  d={`M 50 13 Q ${ctrlX} ${ctrlY} ${cordEndX} ${cordEndY}`}
                  fill="none"
                  stroke="#c91834"
                  strokeWidth="3.6"
                  strokeLinecap="round"
                />
                {/* Braided Gold Zari Wrap Around Cord */}
                <path
                  d={`M 50 13 Q ${ctrlX} ${ctrlY} ${cordEndX} ${cordEndY}`}
                  fill="none"
                  stroke="#ffd96a"
                  strokeWidth="2.2"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />

                {/* Golden Pearl Jhumka & Tassel Assembly attached at Cord Tip */}
                <g transform={`translate(${cordEndX}, ${cordEndY}) rotate(${tiltDeg})`}>
                  <g className={!isDragging && !isAutoPulling ? 'latkan-idle-group' : ''}>
                    {/* Pull progress aura ring */}
                    <circle
                      cx="0"
                      cy="14"
                      r={14 + progress * 4}
                      fill="rgba(255, 212, 82, 0.14)"
                      stroke="#ffdf7a"
                      strokeWidth="1.6"
                      strokeDasharray="88"
                      strokeDashoffset={88 * (1 - progress)}
                      opacity={0.35 + progress * 0.65}
                    />

                    {/* Cream Pearl Bead */}
                    <circle
                      cx="0"
                      cy="2"
                      r="4.2"
                      fill="#fff7e2"
                      stroke={`url(#goldCap-${uid})`}
                      strokeWidth="1.2"
                    />

                    {/* Filigree Gold Jhumka Dome */}
                    <path
                      d="M -9 14 C -8 6, 8 6, 9 14 Z"
                      fill={`url(#goldCap-${uid})`}
                      stroke="#5c3504"
                      strokeWidth="1.1"
                    />
                    <line
                      x1="-9.5"
                      y1="14.5"
                      x2="9.5"
                      y2="14.5"
                      stroke="#fff0b3"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />

                    {/* Crimson & Gold Silk Tassel Strands */}
                    <path
                      d="M -7 15 L -9.5 31 L -4 29 L 0 33 L 4 29 L 9.5 31 L 7 15 Z"
                      fill={`url(#crimsonSilk-${uid})`}
                      stroke="#480411"
                      strokeWidth="0.9"
                    />
                    <line x1="-3.5" y1="15" x2="-4.2" y2="29" stroke="#f7cb5e" strokeWidth="0.9" />
                    <line x1="0" y1="15" x2="0" y2="32" stroke="#f7cb5e" strokeWidth="1.1" />
                    <line x1="3.5" y1="15" x2="4.2" y2="29" stroke="#f7cb5e" strokeWidth="0.9" />
                  </g>
                </g>
              </svg>

              <span className="dori-pull-pill">
                <ChevronDown size={14} className="pull-chevron-anim" />
                <span>
                  {progress >= 0.72
                    ? 'Almost there — keep pulling!'
                    : isDragging
                      ? 'Pull Down to Unveil Dates...'
                      : 'Pull String / Tap to Reveal Dates • डोरी खींचें'}
                </span>
              </span>
            </div>
          </div>
        )}

        {isRevealed && (
          <div className="revealed-footer-bar">
            <span className="revealed-blessed-note">
              <Sparkles size={13} /> Shubh Muhurat Unveiled • शुभ लग्न दर्शन
            </span>
            <button type="button" className="replay-pull-btn" onClick={handleReplay}>
              <RotateCcw size={13} />
              <span>Replay String Pull</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
