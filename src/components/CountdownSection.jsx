import React, { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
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

export default function CountdownSection() {
  const [activeEvent, setActiveEvent] = useState('wedding');
  const currentTarget = WEDDING_DATA.dates[activeEvent];
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(currentTarget.isoTarget));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(currentTarget.isoTarget));
    const timerId = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(currentTarget.isoTarget));
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [currentTarget.isoTarget]);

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
              aria-selected={activeEvent === 'wedding'}
              className={`toggle-pill ${activeEvent === 'wedding' ? 'is-active' : ''}`}
              onClick={() => setActiveEvent('wedding')}
            >
              Shubh Vivah • 2 Feb 2027
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeEvent === 'reception'}
              className={`toggle-pill ${activeEvent === 'reception' ? 'is-active' : ''}`}
              onClick={() => setActiveEvent('reception')}
            >
              Reception • 5 Feb 2027
            </button>
          </div>
        </div>

        <div className="countdown-grid">
          {units.map((u, idx) => (
            <div
              key={u.label}
              className="countdown-medallion"
              style={{ '--stagger-delay': `${idx * 90}ms` }}
            >
              <span className="medallion-halo-arc" aria-hidden="true" />
              <div className="medallion-inner">
                <span key={u.value} className="medallion-value digit-tick-pop">
                  {String(u.value).padStart(2, '0')}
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
            {timeLeft.arrived
              ? `The auspicious celebration of ${currentTarget.title} has arrived!`
              : `Until ${currentTarget.title} — ${currentTarget.fullDate}`}
          </span>
        </p>
      </div>
    </section>
  );
}
