import React from 'react';
import { Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { ROYAL_PHOTOS } from '../data/illustrations';
import RoyalPortraitFrame from './RoyalPortraitFrame';
import MuhuratReveal from './MuhuratReveal';
import {
  LitDiya,
  RoyalDivider,
  SacredKalash,
  SwingingToranGarland,
  VarmalaUnionEmblem,
} from './RoyalSvgMotifs';

export default function HeroInvocation({ onShowerFlowers, onRevealDates, onResetReveal }) {
  const { groom, bride } = WEDDING_DATA.couple;

  return (
    <header id="sacred-top" className="hero-section">
      <SwingingToranGarland className="hero-toran" />

      <div className="container">
        {/* Sacred Ganesh Vandana Banner */}
        <div className="invocation-panel reveal-block is-visible">
          <div className="invocation-top-strip">
            <SacredKalash size={68} className="kalash-flank kalash-float" />
            <div className="invocation-mantra-box">
              <p className="sanskrit-invocation">{WEDDING_DATA.sanskritInvocation}</p>
              <p className="sanskrit-shloka">
                {WEDDING_DATA.ganeshShloka[0]}
                <br />
                {WEDDING_DATA.ganeshShloka[1]}
              </p>
            </div>
            <SacredKalash size={68} className="kalash-flank kalash-float-delayed" />
          </div>

          <div className="ganesha-stage">
            <LitDiya size={74} className="hero-diya-left" />
            <div className="ganesha-photo-mandala">
              <div className="chakra-halo-ring" aria-hidden="true" />
              <div className="chakra-halo-ring chakra-halo-inner" aria-hidden="true" />
              <RoyalPortraitFrame
                src={ROYAL_PHOTOS.ganesha}
                alt="AI painted royal Lord Ganesha seated on a glowing lotus"
                variant="medallion"
                className="ganesha-portrait-frame"
                kenBurns
                priority
              />
            </div>
            <LitDiya size={74} className="hero-diya-right" />
          </div>

          <p className="shloka-translation">{WEDDING_DATA.ganeshShlokaMeaning}</p>
        </div>

        <RoyalDivider />

        {/* Grand Jharokha Palace Hero Card */}
        <section className="jharokha-hero-card reveal-block is-visible" aria-label="Couple Announcement">
          <div className="jharokha-arch-crown" aria-hidden="true">
            <span className="arch-kalash-dot" />
          </div>

          <div className="hero-fairy-garland" aria-hidden="true">
            {Array.from({ length: 11 }, (_, idx) => (
              <span
                key={idx}
                className="fairy-garland-bulb"
                style={{ animationDelay: `${idx * 0.22}s` }}
              />
            ))}
          </div>

          <div className="jharokha-inner">
            <p className="hero-blessing-eyebrow">
              With the divine grace of Lord Ganesha &amp; blessings of our elders
            </p>
            <p className="hindi-occasion-label">॥ शुभ विवाह निमंत्रण पत्रिका ॥</p>

            {/* Featured Cinematic Static AI Royal Couple Portrait */}
            <div className="hero-couple-portrait-wrap">
              <RoyalPortraitFrame
                src={ROYAL_PHOTOS.royalPortrait}
                alt="AI illustrated royal wedding portrait of Mayank and Sapna beneath floral mandap"
                hindiCaption="॥ शुभ परिणय • मयंक संग सपना ॥"
                caption="With Divine Grace & Eternal Blessings"
                variant="arch"
                className="hero-portrait-frame"
                kenBurns
                priority
              />
            </div>

            <div className="couple-showcase">
              <div className="person-block person-block-glow">
                <span className="person-role-pill">Chiranjeevi • Groom</span>
                <h1 className="royal-couple-name">{groom.name}</h1>
                <p className="hindi-subname">{groom.hindiName}</p>
                <p className="person-lineage">
                  {groom.relationLabel}
                  <br />
                  <strong>{groom.parentsLine}</strong>
                </p>
              </div>

              <div className="union-crest-wrap">
                <VarmalaUnionEmblem size={124} />
                <span className="weds-hindi-tag">परिणय सूत्र</span>
              </div>

              <div className="person-block person-block-glow">
                <span className="person-role-pill">Saubhagyawati • Bride</span>
                <h2 className="royal-couple-name">{bride.name}</h2>
                <p className="hindi-subname">{bride.hindiName}</p>
                <p className="person-lineage">
                  {bride.relationLabel}
                  <br />
                  <strong>
                    {bride.mother} &amp; {bride.fatherOriginal}
                  </strong>
                </p>
              </div>
            </div>

            <MuhuratReveal onRevealDates={onRevealDates} onResetReveal={onResetReveal} />

            <div className="hero-cta-row">
              <button type="button" className="btn-royal-gold" onClick={onShowerFlowers}>
                <Sparkles size={17} />
                <span>Shower Blessings • पुष्प वर्षा</span>
              </button>
              <a href="#ceremonies" className="btn-royal-outline">
                View Ceremonies &amp; Venue
              </a>
            </div>
          </div>
        </section>
      </div>
    </header>
  );
}
