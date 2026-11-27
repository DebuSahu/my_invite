import React, { useState } from 'react';
import { CalendarPlus, Flame, MapPin, Sparkles } from 'lucide-react';
import { WEDDING_DATA, downloadEventIcs } from '../data/weddingData';
import { ROYAL_PHOTOS } from '../data/illustrations';
import RoyalPortraitFrame from './RoyalPortraitFrame';
import { LitDiya } from './RoyalSvgMotifs';

export default function EventsSection({ datesRevealed = false, onGoToReveal }) {
  const [selectedRitual, setSelectedRitual] = useState(0);
  const { wedding, reception } = WEDDING_DATA.dates;

  return (
    <section id="ceremonies" className="section-block events-section reveal-block">
      <div className="container">
        <div className="section-heading-wrap">
          <p className="section-sanskrit-tag">॥ मांगलिक कार्यक्रम ॥</p>
          <h2 className="section-title">Sacred Ceremonies &amp; Celebrations</h2>
          <p className="section-subtitle">
            Join us in honoring time-honored Vedic traditions and joyous celebrations as two souls
            embark on a sacred journey together.
          </p>
        </div>

        <div className="events-grid">
          {/* Shubh Vivah Card */}
          <article className="ceremony-royal-card">
            <RoyalPortraitFrame
              src={ROYAL_PHOTOS.vivahPheras}
              alt="AI illustrated royal mandap Pheras around sacred Havan Kund fire"
              variant="palace"
              className="ceremony-banner-frame"
              kenBurns
            />

            {datesRevealed ? (
              <div className="ceremony-date-crest">
                <span className="crest-day">{wedding.day}</span>
                <div>
                  <span className="crest-month">{wedding.monthYear}</span>
                  <span className="crest-weekday">{wedding.weekday}</span>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="ceremony-date-crest is-sealed"
                onClick={onGoToReveal}
              >
                <span className="crest-day">??</span>
                <div>
                  <span className="crest-month">Date Sealed</span>
                  <span className="crest-weekday">Light Diya above to reveal</span>
                </div>
              </button>
            )}

            <div className="ceremony-body">
              <p className="ceremony-hindi">{wedding.hindiTitle}</p>
              <h3 className="ceremony-title">{wedding.title}</h3>
              <p className="ceremony-subtitle">{wedding.subtitle}</p>
              <p className="ceremony-desc">{wedding.description}</p>

              <ul className="ritual-chip-list">
                {wedding.ritualHighlights.map((item) => (
                  <li key={item} className="ritual-chip">
                    <Flame size={13} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="ceremony-actions">
                {datesRevealed ? (
                  <button
                    type="button"
                    className="btn-card-gold"
                    onClick={() => downloadEventIcs('vivah')}
                  >
                    <CalendarPlus size={16} />
                    <span>Save Vivah Date (.ics)</span>
                  </button>
                ) : (
                  <button type="button" className="btn-card-gold" onClick={onGoToReveal}>
                    <Flame size={16} />
                    <span>Light Diya to Reveal Date</span>
                  </button>
                )}
              </div>
            </div>
          </article>

          {/* Grand Reception Card */}
          <article className="ceremony-royal-card ceremony-featured">
            <RoyalPortraitFrame
              src={ROYAL_PHOTOS.receptionPalace}
              alt="AI illustrated twilight royal reception palace glowing with sky lanterns"
              variant="palace"
              className="ceremony-banner-frame"
              kenBurns
            />

            {datesRevealed ? (
              <div className="ceremony-date-crest">
                <span className="crest-day">{reception.day}</span>
                <div>
                  <span className="crest-month">{reception.monthYear}</span>
                  <span className="crest-weekday">{reception.weekday}</span>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="ceremony-date-crest is-sealed"
                onClick={onGoToReveal}
              >
                <span className="crest-day">??</span>
                <div>
                  <span className="crest-month">Date Sealed</span>
                  <span className="crest-weekday">Light Diya above to reveal</span>
                </div>
              </button>
            )}

            <div className="ceremony-body">
              <p className="ceremony-hindi">{reception.hindiTitle}</p>
              <h3 className="ceremony-title">{reception.title}</h3>
              <p className="ceremony-subtitle">{reception.subtitle}</p>
              <p className="ceremony-desc">{reception.description}</p>

              <div className="venue-inline-pill">
                <MapPin size={16} />
                <span>{reception.venueFull}</span>
              </div>

              <ul className="ritual-chip-list">
                {reception.ritualHighlights.map((item) => (
                  <li key={item} className="ritual-chip">
                    <Sparkles size={13} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="ceremony-actions">
                {datesRevealed ? (
                  <button
                    type="button"
                    className="btn-card-gold"
                    onClick={() => downloadEventIcs('reception')}
                  >
                    <CalendarPlus size={16} />
                    <span>Save Reception Date (.ics)</span>
                  </button>
                ) : (
                  <button type="button" className="btn-card-gold" onClick={onGoToReveal}>
                    <Flame size={16} />
                    <span>Light Diya to Reveal Date</span>
                  </button>
                )}
                <a
                  href={reception.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-card-outline"
                >
                  <MapPin size={16} />
                  <span>Open Maps</span>
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Interactive Hindu Wedding Rituals Guide */}
        <div className="rituals-explorer-panel">
          <div className="rituals-header">
            <LitDiya size={52} />
            <div>
              <p className="rituals-kicker">Sacred Vedic Heritage • वैदिक संस्कार</p>
              <h3 className="rituals-heading">Essence of the Hindu Wedding Rituals</h3>
            </div>
            <LitDiya size={52} />
          </div>

          <div className="ritual-tabs" role="tablist" aria-label="Hindu wedding rituals">
            {WEDDING_DATA.sacredRituals.map((ritual, idx) => (
              <button
                key={ritual.title}
                type="button"
                role="tab"
                aria-selected={selectedRitual === idx}
                className={`ritual-tab-btn ${selectedRitual === idx ? 'is-active' : ''}`}
                onClick={() => setSelectedRitual(idx)}
              >
                <span className="tab-sanskrit">{ritual.sanskrit}</span>
                <span className="tab-english">{ritual.title}</span>
              </button>
            ))}
          </div>

          <div className="ritual-detail-box" role="tabpanel">
            <p className="detail-sanskrit">{WEDDING_DATA.sacredRituals[selectedRitual].sanskrit}</p>
            <h4 className="detail-title">{WEDDING_DATA.sacredRituals[selectedRitual].title}</h4>
            <p className="detail-desc">{WEDDING_DATA.sacredRituals[selectedRitual].description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
