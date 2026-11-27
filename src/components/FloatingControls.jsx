import React from 'react';
import { RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';

const NAV_LINKS = [
  { href: '#sacred-top', label: 'Ganesh' },
  { href: '#countdown', label: 'Muhurat' },
  { href: '#families', label: 'Families' },
  { href: '#ceremonies', label: 'Vivah' },
  { href: '#venue', label: 'Venue' },
  { href: '#story-gallery', label: 'Moments' },
  { href: '#blessings', label: 'Aashirwad' },
];

export default function FloatingControls({
  audioEnabled,
  onToggleAudio,
  onShowerFlowers,
  onReplayEntrance,
}) {
  return (
    <>
      <nav className="floating-top-nav" aria-label="Invitation sections">
        <div className="nav-brand-group">
          <div className="nav-brand-om" aria-hidden="true">
            ॐ
          </div>
          <span className="nav-mobile-couple">Mayank ♥ Sapna</span>
        </div>
        <div className="nav-links-scroll">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} className="nav-pill-link">
              {item.label}
            </a>
          ))}
        </div>
        <div className="nav-utility-btns">
          <button
            type="button"
            className="icon-pill-btn"
            onClick={onShowerFlowers}
            title="Shower Sacred Flowers (पुष्प वर्षा)"
            aria-label="Shower Sacred Flowers"
          >
            <Sparkles size={16} />
          </button>
          <button
            type="button"
            className={`icon-pill-btn ${audioEnabled ? 'is-sound-on' : ''}`}
            onClick={onToggleAudio}
            title={audioEnabled ? 'Mute Temple Chimes' : 'Play Sacred Temple Chimes'}
            aria-label={audioEnabled ? 'Mute Temple Chimes' : 'Play Sacred Temple Chimes'}
          >
            {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
          <button
            type="button"
            className="icon-pill-btn"
            onClick={onReplayEntrance}
            title="Replay Royal Gate Entrance"
            aria-label="Replay Royal Gate Entrance"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </nav>
    </>
  );
}
