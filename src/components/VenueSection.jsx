import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Flame, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { ROYAL_PHOTOS } from '../data/illustrations';
import RoyalPortraitFrame from './RoyalPortraitFrame';

export default function VenueSection({ datesRevealed = false, onGoToReveal }) {
  const [copied, setCopied] = useState(false);
  const { reception } = WEDDING_DATA.dates;

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(reception.venueFull).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    });
  };

  return (
    <section id="venue" className="section-block venue-section reveal-block">
      <div className="container">
        <div className="venue-palace-card">
          <div className="section-heading-wrap">
            <p className="section-sanskrit-tag">॥ स्वागत स्थल एवं दिशा निर्देश ॥</p>
            <h2 className="section-title">Royal Reception Venue</h2>
          </div>

          <div className="venue-artwork-stage">
            <RoyalPortraitFrame
              src={ROYAL_PHOTOS.receptionPalace}
              alt="AI illustrated royal heritage reception palace for Hotel Surya Galaxy"
              hindiCaption={
                datesRevealed
                  ? '॥ स्वागत द्वार • 5 फरवरी 2027 ॥'
                  : '॥ स्वागत द्वार • शुभ आशीर्वाद समारोह ॥'
              }
              variant="palace"
              className="venue-palace-frame"
              kenBurns
            />
          </div>

          <div className="venue-details-content">
            {datesRevealed ? (
              <span className="venue-date-tag">
                {reception.fullDate} &bull; Aashirwad Samaroh
              </span>
            ) : (
              <button
                type="button"
                className="venue-date-tag venue-date-sealed-btn"
                onClick={onGoToReveal}
              >
                <Flame size={13} />
                <span>Date Sealed &bull; Light Diya Above to Reveal</span>
              </button>
            )}
            <h3 className="venue-palace-name">{reception.venueName}</h3>
            <p className="venue-palace-locality">{reception.venueLocality}</p>
            <p className="venue-welcome-note">
              Your gracious presence at the Reception Celebration will add warmth, joy, and divine
              blessings to the beginning of Mayank &amp; Sapna&apos;s new journey.
            </p>

            <div className="venue-cta-group">
              <a
                href={reception.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-royal-gold"
              >
                <MapPin size={17} />
                <span>Navigate via Google Maps</span>
                <ExternalLink size={14} />
              </a>

              <button type="button" className="btn-royal-outline" onClick={handleCopyAddress}>
                {copied ? <Check size={17} /> : <Copy size={17} />}
                <span>{copied ? 'Venue Address Copied!' : 'Copy Venue Address'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
