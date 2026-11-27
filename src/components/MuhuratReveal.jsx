import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { CalendarHeart, CalendarPlus, Flame, MapPin, RotateCcw, Sparkles } from 'lucide-react';
import { WEDDING_DATA, downloadEventIcs } from '../data/weddingData';
import { sacredAudio } from '../utils/audioChime';

const VIVAH_SPIN_CANDIDATES = [
  { day: '14', monthYear: 'Jan 2027', weekday: 'Thursday' },
  { day: '19', monthYear: 'Jan 2027', weekday: 'Tuesday' },
  { day: '24', monthYear: 'Jan 2027', weekday: 'Sunday' },
  { day: '28', monthYear: 'Jan 2027', weekday: 'Thursday' },
  { day: '31', monthYear: 'Jan 2027', weekday: 'Sunday' },
  { day: '01', monthYear: 'Feb 2027', weekday: 'Monday' },
];

const RECEPTION_SPIN_CANDIDATES = [
  { day: '18', monthYear: 'Jan 2027', weekday: 'Monday' },
  { day: '25', monthYear: 'Jan 2027', weekday: 'Monday' },
  { day: '30', monthYear: 'Jan 2027', weekday: 'Saturday' },
  { day: '03', monthYear: 'Feb 2027', weekday: 'Wednesday' },
  { day: '04', monthYear: 'Feb 2027', weekday: 'Thursday' },
  { day: '07', monthYear: 'Feb 2027', weekday: 'Sunday' },
];

const CELEBRATION_SPARKS = Array.from({ length: 18 }, (_, idx) => {
  const angle = (idx / 18) * Math.PI * 2;
  const radius = 58 + (idx % 3) * 26;
  return {
    id: idx,
    tx: `${Math.round(Math.cos(angle) * radius)}px`,
    ty: `${Math.round(Math.sin(angle) * radius * 0.65)}px`,
    delay: `${(idx % 4) * 35}ms`,
    char: ['✦', '✿', '❖', '✧'][idx % 4],
  };
});

export default function MuhuratReveal({ onRevealDates, onResetReveal }) {
  const uid = useId().replace(/:/g, '');
  const { wedding, reception } = WEDDING_DATA.dates;

  // phases: 'locked' | 'igniting' | 'revealed'
  const [phase, setPhase] = useState('locked');
  const [vivahLocked, setVivahLocked] = useState(false);
  const [receptionLocked, setReceptionLocked] = useState(false);
  const [vivahPreview, setVivahPreview] = useState({ day: '??', monthYear: 'FEB 2027', weekday: 'Auspicious Day' });
  const [receptionPreview, setReceptionPreview] = useState({
    day: '??',
    monthYear: 'FEB 2027',
    weekday: 'Grand Evening',
  });
  const [burstKey, setBurstKey] = useState(0);

  const timersRef = useRef([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => {
      window.clearTimeout(id);
      window.clearInterval(id);
    });
    timersRef.current = [];
  }, []);

  useEffect(() => clearAllTimers, [clearAllTimers]);

  const finishReveal = useCallback(() => {
    setVivahPreview({
      day: wedding.day,
      monthYear: wedding.monthYear,
      weekday: wedding.weekday,
    });
    setReceptionPreview({
      day: reception.day,
      monthYear: reception.monthYear,
      weekday: reception.weekday,
    });
    setVivahLocked(true);
    setReceptionLocked(true);
    setPhase('revealed');
    setBurstKey((prev) => prev + 1);
    if (onRevealDates) {
      onRevealDates();
    }
  }, [onRevealDates, reception.day, reception.monthYear, reception.weekday, wedding.day, wedding.monthYear, wedding.weekday]);

  const handleIgniteReveal = useCallback(() => {
    if (phase !== 'locked') return;
    clearAllTimers();

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      finishReveal();
      return;
    }

    setPhase('igniting');
    setVivahLocked(false);
    setReceptionLocked(false);
    sacredAudio.playDiyaIgnite();

    let tickIndex = 0;
    const spinInterval = window.setInterval(() => {
      tickIndex += 1;
      const vPick = VIVAH_SPIN_CANDIDATES[tickIndex % VIVAH_SPIN_CANDIDATES.length];
      const rPick = RECEPTION_SPIN_CANDIDATES[(tickIndex + 2) % RECEPTION_SPIN_CANDIDATES.length];

      setVivahPreview((prev) => (tickIndex >= 8 ? prev : vPick));
      setReceptionPreview(rPick);
      if (tickIndex <= 9) {
        sacredAudio.playRevealTick(tickIndex);
      }
    }, 95);
    timersRef.current.push(spinInterval);

    // Lock in Shubh Vivah first for exciting 1-2 cadence
    const vivahTimer = window.setTimeout(() => {
      setVivahPreview({
        day: wedding.day,
        monthYear: wedding.monthYear,
        weekday: wedding.weekday,
      });
      setVivahLocked(true);
      sacredAudio.playRevealTick(5);
    }, 820);
    timersRef.current.push(vivahTimer);

    // Lock in Grand Reception & fire celebration!
    const receptionTimer = window.setTimeout(() => {
      window.clearInterval(spinInterval);
      finishReveal();
    }, 1180);
    timersRef.current.push(receptionTimer);
  }, [clearAllTimers, finishReveal, phase, wedding.day, wedding.monthYear, wedding.weekday]);

  const handleReplay = () => {
    clearAllTimers();
    setPhase('locked');
    setVivahLocked(false);
    setReceptionLocked(false);
    setVivahPreview({ day: '??', monthYear: 'FEB 2027', weekday: 'Auspicious Day' });
    setReceptionPreview({ day: '??', monthYear: 'FEB 2027', weekday: 'Grand Evening' });
    if (onResetReveal) {
      onResetReveal();
    }
  };

  const isRevealed = phase === 'revealed';
  const isIgniting = phase === 'igniting';

  return (
    <div
      id="muhurat-reveal"
      className={`muhurat-reveal-stage ${isIgniting ? 'is-igniting' : ''} ${
        isRevealed ? 'is-revealed' : ''
      }`}
    >
      {burstKey > 0 && (
        <div key={burstKey} className="reveal-spark-burst" aria-hidden="true">
          {CELEBRATION_SPARKS.map((sp) => (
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

      <div className="muhurat-chamber-box">
        <div className="muhurat-chamber-header">
          <span className="muhurat-eyebrow-hi">॥ शुभ लग्न एवं विवाह तिथि ॥</span>
          <span className="muhurat-eyebrow-en">Sacred Panchang Muhurat</span>
        </div>

        {/* Twin Panchang Date Tumbler Plaques */}
        <div className="panchang-plaques-grid">
          {/* Shubh Vivah Plaque */}
          <div
            className={`panchang-plaque ${
              vivahLocked ? 'is-plaque-locked' : isIgniting ? 'is-plaque-spinning' : 'is-plaque-sealed'
            }`}
            onClick={phase === 'locked' ? handleIgniteReveal : undefined}
            role={phase === 'locked' ? 'button' : undefined}
            tabIndex={phase === 'locked' ? 0 : undefined}
            onKeyDown={
              phase === 'locked'
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleIgniteReveal();
                    }
                  }
                : undefined
            }
            aria-label={
              vivahLocked
                ? `Shubh Vivah: ${wedding.fullDate}`
                : 'Sealed Shubh Vivah date. Activate to reveal wedding date.'
            }
          >
            <div className="plaque-head">
              <CalendarHeart size={16} />
              <span className="plaque-label-en">Shubh Vivah</span>
              <span className="plaque-label-hi">शुभ विवाह</span>
            </div>

            <div className="plaque-tumbler-window">
              <span className="tumbler-day-num">{vivahPreview.day}</span>
              <div className="tumbler-meta">
                <strong className="tumbler-month">{vivahPreview.monthYear}</strong>
                <span className="tumbler-weekday">{vivahPreview.weekday}</span>
              </div>
            </div>

            <div className="plaque-foot">
              {vivahLocked ? (
                <button
                  type="button"
                  className="plaque-save-chip"
                  onClick={(e) => {
                    e.stopPropagation();
                    downloadEventIcs('vivah');
                  }}
                >
                  <CalendarPlus size={13} />
                  <span>Save Vivah Date</span>
                </button>
              ) : (
                <span className="plaque-mystery-note">
                  {isIgniting ? 'Reading Panchang...' : 'Tap Diya below to unveil'}
                </span>
              )}
            </div>
          </div>

          {/* Grand Reception Plaque */}
          <div
            className={`panchang-plaque ${
              receptionLocked
                ? 'is-plaque-locked'
                : isIgniting
                  ? 'is-plaque-spinning'
                  : 'is-plaque-sealed'
            }`}
            onClick={phase === 'locked' ? handleIgniteReveal : undefined}
            role={phase === 'locked' ? 'button' : undefined}
            tabIndex={phase === 'locked' ? 0 : undefined}
            onKeyDown={
              phase === 'locked'
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleIgniteReveal();
                    }
                  }
                : undefined
            }
            aria-label={
              receptionLocked
                ? `Grand Reception: ${reception.fullDate} at ${reception.venueFull}`
                : 'Sealed Grand Reception date. Activate to reveal reception date.'
            }
          >
            <div className="plaque-head">
              <Flame size={16} />
              <span className="plaque-label-en">Grand Reception</span>
              <span className="plaque-label-hi">आशीर्वाद</span>
            </div>

            <div className="plaque-tumbler-window">
              <span className="tumbler-day-num">{receptionPreview.day}</span>
              <div className="tumbler-meta">
                <strong className="tumbler-month">{receptionPreview.monthYear}</strong>
                <span className="tumbler-weekday">{receptionPreview.weekday}</span>
              </div>
            </div>

            <div className="plaque-foot">
              {receptionLocked ? (
                <div className="plaque-revealed-venue">
                  <MapPin size={13} />
                  <span>{reception.venueFull}</span>
                </div>
              ) : (
                <span className="plaque-mystery-note">
                  {isIgniting ? 'Aligning Shubh Nakshatra...' : 'Shuklaganj, Unnao'}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Ceremonial Diya Ignition & Lotus Trigger */}
        {!isRevealed && (
          <div className="diya-altar-action">
            <button
              type="button"
              className={`diya-ignite-btn ${isIgniting ? 'is-igniting' : ''}`}
              onClick={handleIgniteReveal}
              disabled={isIgniting}
            >
              <span className="diya-btn-halo" aria-hidden="true" />
              <svg
                className="altar-diya-svg"
                width="44"
                height="44"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id={`altarBrass-${uid}`} x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFF0AE" />
                    <stop offset="55%" stopColor="#D89D28" />
                    <stop offset="100%" stopColor="#854E0C" />
                  </linearGradient>
                  <linearGradient id={`altarFlame-${uid}`} x1="0.5" y1="0" x2="0.5" y2="1">
                    <stop offset="0%" stopColor="#FFFCE0" />
                    <stop offset="50%" stopColor="#FFAC24" />
                    <stop offset="100%" stopColor="#E64A19" />
                  </linearGradient>
                </defs>

                {/* Unlit waiting spark vs Lit Flame */}
                {isIgniting ? (
                  <g className="altar-flame-lit">
                    <circle cx="32" cy="22" r="16" fill="rgba(255, 200, 60, 0.35)" />
                    <path
                      d="M32 7 C38 16, 41 24, 37 31 C35 34, 29 34, 27 31 C23 24, 26 16, 32 7 Z"
                      fill={`url(#altarFlame-${uid})`}
                    />
                    <path
                      d="M32 14 C35 20, 36 25, 34 29 C33 31, 31 31, 30 29 C28 25, 29 20, 32 14 Z"
                      fill="#FFFBE6"
                    />
                  </g>
                ) : (
                  <g className="altar-spark-wait">
                    <circle cx="32" cy="24" r="3" fill="#FFE38E" />
                    <path
                      d="M32 15 L33.5 22 L40.5 23.5 L33.5 25 L32 32 L30.5 25 L23.5 23.5 L30.5 22 Z"
                      fill="#FFF4BD"
                      opacity="0.88"
                    />
                  </g>
                )}

                {/* Wick & Ornate Brass Lamp */}
                <rect x="30.8" y="32" width="2.4" height="5" rx="1" fill="#3E1D09" />
                <path
                  d="M12 37 C20 35.5, 44 35.5, 52 37 C49 47, 42 52, 32 52 C22 52, 15 47, 12 37 Z"
                  fill={`url(#altarBrass-${uid})`}
                  stroke="#FFF2BC"
                  strokeWidth="1.2"
                />
                <path d="M24 52 L21 57 L43 57 L40 52 Z" fill={`url(#altarBrass-${uid})`} />
              </svg>

              <span className="diya-btn-text-group">
                <span className="diya-btn-primary">
                  {isIgniting ? 'Igniting Shubh Muhurat...' : 'Light Sacred Diya & Reveal Dates'}
                </span>
                <span className="diya-btn-hindi">
                  {isIgniting
                    ? 'शुभ लग्न प्रकट हो रहा है...'
                    : 'शुभ तिथि देखने के लिए दीप प्रज्वलित करें'}
                </span>
              </span>
            </button>
          </div>
        )}

        {isRevealed && (
          <div className="revealed-footer-bar">
            <span className="revealed-blessed-note">
              <Sparkles size={14} />
              <span>Shubh Muhurat Unveiled • शुभ लग्न दर्शन</span>
            </span>
            <button type="button" className="replay-pull-btn" onClick={handleReplay}>
              <RotateCcw size={13} />
              <span>Replay Diya Reveal</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
