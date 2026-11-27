import React from 'react';
import RoyalPortraitFrame from './RoyalPortraitFrame';

export default function CartoonStoryGallery({ scenes, datesRevealed = false }) {
  return (
    <section id="story-gallery" className="section-block gallery-section reveal-block">
      <div className="container">
        <div className="section-heading-wrap">
          <p className="section-sanskrit-tag">॥ पावन झलकियाँ • शुभ चित्रमाला ॥</p>
          <h2 className="section-title">Royal Illustrated Wedding Moments</h2>
          <p className="section-subtitle">
            Enjoy luminous AI-illustrated sacred scenes from Lord Ganesha&apos;s blessings and the
            royal Varmala to the seven Pheras around the holy Havan Kund and twilight reception
            palace.
          </p>
        </div>

        <div className="story-cards-grid">
          {scenes.map((scene, idx) => (
            <div
              key={scene.id}
              className="story-card-item"
              style={{ '--stagger-delay': `${idx * 80}ms` }}
            >
              <RoyalPortraitFrame
                src={scene.src}
                alt={scene.alt}
                hindiCaption={scene.hindiTitle}
                caption={datesRevealed ? scene.title : scene.sealedTitle || scene.title}
                variant={scene.variant || 'palace'}
                kenBurns
              />
              <p className="story-card-note">
                {datesRevealed ? scene.description : scene.sealedDescription || scene.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
