import React from 'react';
import { HeartHandshake } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { ROYAL_PHOTOS } from '../data/illustrations';
import RoyalPortraitFrame from './RoyalPortraitFrame';
import { RoyalDivider } from './RoyalSvgMotifs';

export default function FamilySection() {
  const { groom, bride } = WEDDING_DATA.couple;

  return (
    <section id="families" className="section-block family-section reveal-block">
      <div className="container">
        <div className="section-heading-wrap">
          <p className="section-sanskrit-tag">॥ परिवार परिचय एवं स्नेह निमंत्रण ॥</p>
          <h2 className="section-title">Two Sacred Families Unite</h2>
          <p className="section-subtitle">
            Cordially inviting your gracious presence and heartfelt blessings as we celebrate the
            holy union of our children.
          </p>
        </div>

        <div className="family-cards-grid">
          {/* Groom Family Card */}
          <article className="family-parchment-card">
            <div className="card-corner-tl" aria-hidden="true" />
            <div className="card-corner-tr" aria-hidden="true" />
            <div className="card-corner-bl" aria-hidden="true" />
            <div className="card-corner-br" aria-hidden="true" />

            <span className="family-house-badge">{groom.hindiHouseTitle}</span>
            <h3 className="family-house-heading">{groom.houseTitle}</h3>

            <div className="family-member-focus">
              <span className="family-role-label">Groom • वर</span>
              <p className="family-star-name">{groom.name}</p>
            </div>

            <div className="family-parents-box">
              <p className="parents-title">Son of</p>
              <p className="parent-name">{groom.father}</p>
              <p className="parent-amp">&amp;</p>
              <p className="parent-name">{groom.mother}</p>
            </div>
          </article>

          {/* Sacred Center Varmala AI Illustration Bridge */}
          <div className="family-center-bridge">
            <RoyalPortraitFrame
              src={ROYAL_PHOTOS.varmala}
              alt="AI illustrated Hindu wedding couple holding fragrant Varmala garlands"
              variant="cameo"
              className="varmala-cameo-frame"
              kenBurns
            />
            <div className="bridge-badge">
              <HeartHandshake size={18} />
              <span>शुभ बंधन</span>
            </div>
          </div>

          {/* Bride Family Card */}
          <article className="family-parchment-card">
            <div className="card-corner-tl" aria-hidden="true" />
            <div className="card-corner-tr" aria-hidden="true" />
            <div className="card-corner-bl" aria-hidden="true" />
            <div className="card-corner-br" aria-hidden="true" />

            <span className="family-house-badge">{bride.hindiHouseTitle}</span>
            <h3 className="family-house-heading">{bride.houseTitle}</h3>

            <div className="family-member-focus">
              <span className="family-role-label">Bride • वधू</span>
              <p className="family-star-name">{bride.name}</p>
            </div>

            <div className="family-parents-box">
              <p className="parents-title">Daughter of</p>
              <p className="parent-name parent-remembrance">
                <span>{bride.fatherOriginal}</span>
                <span className="remembrance-note">
                  With eternal blessings from heaven &bull; स्वर्गीय आशीर्वाद सहित
                </span>
              </p>
              <p className="parent-amp">&amp;</p>
              <p className="parent-name">{bride.mother}</p>
            </div>
          </article>
        </div>

        <RoyalDivider />
      </div>
    </section>
  );
}
