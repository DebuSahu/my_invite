import React, { useEffect, useState } from 'react';
import { Clock, Flame } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';

function computeTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: false };
}

export default function CountdownSection({ datesRevealed = false, onGoToReveal }) {
  const [activeEvent, setActiveEvent] = useState('wedding');
  const currentTarget = WEDDING_DATA.dates[activeEvent];
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(currentTarget.isoTarget));

  useEffect(() => {
    if (!datesRevealed) return undefined;
    setTimeLeft(computeTimeLeft(currentTarget.isoTarget));
    const timerId = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(currentTarget.isoTarget));
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [currentTarget.isoTarget, datesRevealed]);

  const units = [
    { label: 'Days', hindi: 'दिन', value: timeLeft.days },
    { label: 'Hours', hindi: 'घंटे', value: timeLeft.hours },
    { label: 'Minutes', hindi: 'मिनट', value: timeLeft.minutes },
    { label: 'Seconds', hindi: 'सेकंड', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="section-block countdown-section reveal-block">
      <div className="container">
        <div className="section-heading-wrap">
          <p className="section-sanskrit-tag">॥ शुभ मुहूर्त की प्रतीक्षा ॥</p>
          <h2 className="section-title">Counting Down to the Auspicious Days</h2>
          <div className="countdown-toggle-pills" role="tablist" aria-label="Select countdown event">
            <button
              type="button"
              role="tab"
              aria-selected={activeEvent === 'mehndi'}
              className={`toggle-pill ${activeEvent === 'mehndi' ? 'is-active' : ''}`}
              onClick={() => setActiveEvent('mehndi')}
            >
              {datesRevealed ? 'Mehndi • 31 Jan 2027' : 'Mehndi • Date Sealed'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeEvent === 'haldi'}
              className={`toggle-pill ${activeEvent === 'haldi' ? 'is-active' : ''}`}
              onClick={() => setActiveEvent('haldi')}
            >
              {datesRevealed ? 'Haldi • 1 Feb 2027' : 'Haldi • Date Sealed'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeEvent === 'wedding'}
              className={`toggle-pill ${activeEvent === 'wedding' ? 'is-active' : ''}`}
              onClick={() => setActiveEvent('wedding')}
            >
              {datesRevealed ? 'Shubh Vivah • 2 Feb 2027' : 'Shubh Vivah • Date Sealed'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeEvent === 'reception'}
              className={`toggle-pill ${activeEvent === 'reception' ? 'is-active' : ''}`}
              onClick={() => setActiveEvent('reception')}
            >
              {datesRevealed ? 'Reception • 5 Feb 2027' : 'Reception • Date Sealed'}
            </button>
          </div>
        </div>

        <div className="countdown-grid">
          {units.map((u, idx) => (
            <div
              key={u.label}
              className={`countdown-medallion ${!datesRevealed ? 'is-countdown-sealed' : ''}`}
              style={{ '--stagger-delay': `${idx * 90}ms` }}
            >
              <span className="medallion-halo-arc" aria-hidden="true" />
              <div className="medallion-inner">
                <span className="medallion-value">
                  {datesRevealed ? String(u.value).padStart(2, '0') : '--'}
                </span>
                <span className="medallion-label">{u.label}</span>
                <span className="medallion-hindi">{u.hindi}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="countdown-caption">
          <Clock size={15} />
          <span>
            {!datesRevealed
              ? 'Sacred dates are sealed — light the Diya above to unlock the live countdown.'
              : timeLeft.arrived
                ? `The auspicious celebration of ${currentTarget.title} has arrived!`
                : `Until ${currentTarget.title} — ${currentTarget.fullDate}`}
          </span>
        </p>

        {!datesRevealed && onGoToReveal && (
          <div className="countdown-reveal-cta-wrap">
            <button type="button" className="sealed-reveal-pill-btn" onClick={onGoToReveal}>
              <Flame size={15} />
              <span>Light Sacred Diya Above to Reveal Dates</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
