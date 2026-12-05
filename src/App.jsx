import React, { useCallback, useEffect, useState } from 'react';
import { WEDDING_DATA } from './data/weddingData';
import { STORY_SCENES } from './data/illustrations';
import { sacredAudio } from './utils/audioChime';
import PetalCanvas from './components/PetalCanvas';
import EntranceGate from './components/EntranceGate';
import FloatingControls from './components/FloatingControls';
import HeroInvocation from './components/HeroInvocation';
import CountdownSection from './components/CountdownSection';
import FamilySection from './components/FamilySection';
import EventsSection from './components/EventsSection';
import VenueSection from './components/VenueSection';
import CartoonStoryGallery from './components/CartoonStoryGallery';
import BlessingsSection from './components/BlessingsSection';
import { LitDiya, RoyalDivider } from './components/RoyalSvgMotifs';
import {
  RoyalAmbientAtmosphere,
  SacredSilkMarquee,
  ScrollProgressGarland,
} from './components/RoyalBackdropFX';

export default function App() {
  const [gateOpen, setGateOpen] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [burstSignal, setBurstSignal] = useState(0);
  const [datesRevealed, setDatesRevealed] = useState(false);

  const triggerShower = useCallback((withChime = true) => {
    setBurstSignal((prev) => prev + 1);
    if (withChime) {
      sacredAudio.playPetalChime();
    }
  }, []);

  const handleRevealDates = useCallback(() => {
    setDatesRevealed(true);
    setBurstSignal((prev) => prev + 1);
    sacredAudio.playDateRevealFanfare();
  }, []);

  const handleResetDates = useCallback(() => {
    setDatesRevealed(false);
  }, []);

  const scrollToMuhuratReveal = useCallback(() => {
    const el = document.getElementById('muhurat-reveal');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenGate = useCallback(() => {
    setGateOpen(true);
    setBurstSignal((prev) => prev + 1);
    sacredAudio.playOpeningBlessing();
    const started = sacredAudio.startAmbientDrone();
    setAudioEnabled(Boolean(started));
    window.scrollTo(0, 0);
  }, []);

  const handleToggleAudio = useCallback(() => {
    if (audioEnabled) {
      sacredAudio.stopAmbientDrone();
      setAudioEnabled(false);
    } else {
      sacredAudio.playOpeningBlessing();
      const started = sacredAudio.startAmbientDrone();
      setAudioEnabled(Boolean(started));
    }
  }, [audioEnabled]);

  const handleReplayEntrance = useCallback(() => {
    sacredAudio.stopAmbientDrone();
    setAudioEnabled(false);
    setDatesRevealed(false);
    setGateOpen(false);
    window.scrollTo(0, 0);
  }, []);

  // Scroll-reveal observer for sections once the invitation is opened
  useEffect(() => {
    if (!gateOpen) return undefined;

    const elements = document.querySelectorAll('.reveal-block');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [gateOpen]);

  useEffect(() => {
    return () => {
      sacredAudio.stopAmbientDrone();
    };
  }, []);

  return (
    <div className="royal-app-shell">
      <div className="silk-damask-overlay" aria-hidden="true" />
      <RoyalAmbientAtmosphere />
      <PetalCanvas burstSignal={burstSignal} active />

      {!gateOpen && <EntranceGate onOpen={handleOpenGate} />}

      {gateOpen && (
        <div className="invitation-stage">
          <ScrollProgressGarland />
          <FloatingControls
            audioEnabled={audioEnabled}
            onToggleAudio={handleToggleAudio}
            onShowerFlowers={() => triggerShower(true)}
            onReplayEntrance={handleReplayEntrance}
          />
          <SacredSilkMarquee />

          <main>
            <HeroInvocation
              onShowerFlowers={() => triggerShower(true)}
              onRevealDates={handleRevealDates}
              onResetReveal={handleResetDates}
            />
            <CountdownSection
              datesRevealed={datesRevealed}
              onGoToReveal={scrollToMuhuratReveal}
            />
            <FamilySection />
            <EventsSection
              datesRevealed={datesRevealed}
              onGoToReveal={scrollToMuhuratReveal}
            />
            <VenueSection
              datesRevealed={datesRevealed}
              onGoToReveal={scrollToMuhuratReveal}
            />
            <CartoonStoryGallery scenes={STORY_SCENES} datesRevealed={datesRevealed} />
            <BlessingsSection
              onShowerFlowers={() => triggerShower(true)}
              datesRevealed={datesRevealed}
            />
          </main>

          <footer className="royal-footer">
            <div className="container">
              <RoyalDivider />
              <div className="footer-diya-cluster">
                <LitDiya size={54} />
                <div className="footer-mantra-wrap">
                  <p className="footer-sanskrit">{WEDDING_DATA.closingMantra}</p>
                  <p className="footer-meaning">{WEDDING_DATA.closingMantraMeaning}</p>
                </div>
                <LitDiya size={54} />
              </div>

              <p className="footer-hosts">
                With Warm Regards &amp; Love &bull;{' '}
                <strong>Sahu Family &amp; Kushwaha Family</strong>
              </p>
              <p className="footer-couple-signoff">
                {datesRevealed
                  ? 'Mayank & Sapna • Mehndi: 31 Jan 2027 (At Home) • Haldi: 1 Feb 2027 (At Home) • Vivah: 2 Feb 2027 (Gulmohar Garden, Kadilpur, Prayagraj) • Reception: 5 Feb 2027 (Hotel Surya Galaxy, Shuklaganj, Unnao)'
                  : 'Mayank & Sapna • Mehndi & Haldi (At Home), Shubh Vivah (Gulmohar Garden, Kadilpur, Prayagraj) & Reception (Hotel Surya Galaxy, Shuklaganj, Unnao)'}
              </p>
            </div>
          </footer>
        </div>
      )}
    </div>
  );
}
