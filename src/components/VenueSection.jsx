import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Flame, MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { ROYAL_PHOTOS } from '../data/illustrations';
import RoyalPortraitFrame from './RoyalPortraitFrame';

export default function VenueSection({ datesRevealed = false, onGoToReveal }) {
  const [copiedId, setCopiedId] = useState(null);
  const { wedding, reception } = WEDDING_DATA.dates;

  const handleCopyAddress = (id, address) => {
    navigator.clipboard?.writeText(address).then(() => {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2400);
    });
  };

  const venues = [
    {
      id: 'wedding-venue',
      kicker: 'Haldi, Mehndi & Shubh Vivah Venue',
      photo: ROYAL_PHOTOS.vivahPheras,
      photoAlt: 'AI illustrated royal wedding mandap at Gulmohar Garden, Kadilpur, Prayagraj',
      hindiCaption: datesRevealed
        ? '॥ विवाह स्थल • 31 जनवरी व 2 फरवरी 2027 ॥'
        : '॥ मांगलिक विवाह स्थल • गुलमोहर गार्डन ॥',
      revealedDateTag: '31 Jan & 2 Feb 2027 • Haldi, Mehndi & Shubh Vivah',
      venueName: wedding.venueName,
      venueLocality: wedding.venueLocality,
      venueFull: wedding.venueFull,
      mapsUrl: wedding.mapsUrl,
      note:
        'Join us at Gulmohar Garden for the joyous Haldi & Mehndi festivities and the sacred Vedic Shubh Vivah ceremony.',
    },
    {
      id: 'reception-venue',
      kicker: 'Grand Reception & Aashirwad Venue',
      photo: ROYAL_PHOTOS.receptionPalace,
      photoAlt: 'AI illustrated royal heritage reception palace for Hotel Surya Galaxy',
      hindiCaption: datesRevealed
        ? '॥ स्वागत द्वार • 5 फरवरी 2027 ॥'
        : '॥ स्वागत द्वार • शुभ आशीर्वाद समारोह ॥',
      revealedDateTag: `${reception.fullDate} • Aashirwad Samaroh`,
      venueName: reception.venueName,
      venueLocality: reception.venueLocality,
      venueFull: reception.venueFull,
      mapsUrl: reception.mapsUrl,
      note:
        "Your gracious presence at the Reception Celebration will add warmth, joy, and divine blessings to the beginning of Mayank & Sapna's new journey.",
    },
  ];

  return (
    <section id="venue" className="section-block venue-section reveal-block">
      <div className="container">
        <div className="section-heading-wrap">
          <p className="section-sanskrit-tag">॥ मांगलिक एवं स्वागत स्थल ॥</p>
          <h2 className="section-title">Sacred Wedding &amp; Reception Venues</h2>
        </div>

        <div className="venues-dual-grid">
          {venues.map((v) => {
            const isCopied = copiedId === v.id;
            return (
              <div key={v.id} className="venue-palace-card">
                <p className="venue-card-kicker">{v.kicker}</p>

                <div className="venue-artwork-stage">
                  <RoyalPortraitFrame
                    src={v.photo}
                    alt={v.photoAlt}
                    hindiCaption={v.hindiCaption}
                    variant="palace"
                    className="venue-palace-frame"
                    kenBurns
                  />
                </div>

                <div className="venue-details-content">
                  {datesRevealed ? (
                    <span className="venue-date-tag">{v.revealedDateTag}</span>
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

                  <h3 className="venue-palace-name">{v.venueName}</h3>
                  <p className="venue-palace-locality">{v.venueLocality}</p>
                  <p className="venue-welcome-note">{v.note}</p>

                  <div className="venue-cta-group">
                    <a
                      href={v.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-royal-gold"
                    >
                      <MapPin size={17} />
                      <span>Navigate via Google Maps</span>
                      <ExternalLink size={14} />
                    </a>

                    <button
                      type="button"
                      className="btn-royal-outline"
                      onClick={() => handleCopyAddress(v.id, v.venueFull)}
                    >
                      {isCopied ? <Check size={17} /> : <Copy size={17} />}
                      <span>{isCopied ? 'Venue Address Copied!' : 'Copy Venue Address'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
