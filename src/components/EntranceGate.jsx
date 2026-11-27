import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { ROYAL_PHOTOS } from '../data/illustrations';
import { LitDiya, SwingingToranGarland } from './RoyalSvgMotifs';

export default function EntranceGate({ onOpen }) {
  const [opening, setOpening] = useState(false);

  const handleEnter = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 1050);
  };

  return (
    <div
      className={`entrance-gate ${opening ? 'is-opening' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Royal Wedding Invitation Cover"
    >
      <div className="gate-door gate-door-left" aria-hidden="true">
        <div className="door-inner-frame" />
        <div className="door-arch-medallion door-medallion-left" />
      </div>
      <div className="gate-door gate-door-right" aria-hidden="true">
        <div className="door-inner-frame" />
        <div className="door-arch-medallion door-medallion-right" />
      </div>

      <SwingingToranGarland className="gate-toran" />

      <div className="gate-center-card">
        <div className="gate-card-shimmer" aria-hidden="true" />
        <div className="gate-diya-row">
          <LitDiya size={56} />
          <p className="sanskrit-invocation gate-mantra">{WEDDING_DATA.sanskritInvocation}</p>
          <LitDiya size={56} />
        </div>

        <div className="gate-medallion-stage">
          <div className="gate-mandala-spinner" aria-hidden="true" />
          <div className="gate-gif-medallion">
            <img
              src={ROYAL_PHOTOS.ganesha}
              alt="Lord Ganesha seated on blooming lotus blessing the wedding"
              decoding="async"
              fetchPriority="high"
              className="gate-ganesha-gif is-static-ken-burns"
            />
          </div>
        </div>

        <p className="gate-kicker">मांगलिक परिणयोत्सव • Shubh Vivah</p>

        <h1 className="gate-couple-title">
          <span className="gold-foil-text">{WEDDING_DATA.couple.groom.name}</span>
          <span className="gate-ampersand">संग</span>
          <span className="gold-foil-text">{WEDDING_DATA.couple.bride.name}</span>
        </h1>

        <p className="gate-dates-line">
          Auspicious Parinayotsav &bull; <strong>Jan &ndash; Feb 2027</strong> &bull; Sahu &amp;
          Kushwaha Families
        </p>

        <button type="button" className="royal-seal-button" onClick={handleEnter}>
          <span className="seal-ring" aria-hidden="true" />
          <span className="seal-ring seal-ring-outer" aria-hidden="true" />
          <Sparkles size={18} className="seal-icon" />
          <span className="seal-text-wrap">
            <span className="seal-text-primary">Open Sacred Invitation</span>
            <span className="seal-text-sub">शुभ निमंत्रण खोलें</span>
          </span>
        </button>

        <p className="gate-hint">
          Tap the royal golden seal to swing open the palace doors with chimes &amp; petals
        </p>
      </div>
    </div>
  );
}
