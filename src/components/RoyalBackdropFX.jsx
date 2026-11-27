import React, { useEffect, useRef } from 'react';

const SKY_LANTERNS = [
  { id: 1, left: '6%', delay: '0s', duration: '24s', scale: 0.92 },
  { id: 2, left: '19%', delay: '-8s', duration: '28s', scale: 0.7 },
  { id: 3, left: '78%', delay: '-4s', duration: '26s', scale: 0.85 },
  { id: 4, left: '91%', delay: '-14s', duration: '31s', scale: 0.65 },
];

export function ScrollProgressGarland() {
  const fillRef = useRef(null);
  const jewelRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const applyProgress = () => {
      rafId = 0;
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / scrollable));

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (jewelRef.current) {
        const px = ratio * window.innerWidth;
        jewelRef.current.style.transform = `translate3d(${px.toFixed(1)}px, -50%, 0)`;
      }
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(applyProgress);
    };

    applyProgress();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <div className="royal-scroll-track" aria-hidden="true">
      <div ref={fillRef} className="royal-scroll-fill" />
      <span ref={jewelRef} className="royal-scroll-jewel" />
    </div>
  );
}

export function RoyalAmbientAtmosphere() {
  return (
    <div className="royal-ambient-stage" aria-hidden="true">
      <div className="royal-god-rays" />

      {/* Rotating Translucent Sacred Cosmic Mandalas */}
      <svg className="ambient-mandala ambient-mandala-left" viewBox="0 0 320 320" fill="none">
        <circle cx="160" cy="160" r="146" stroke="#f4cf6a" strokeWidth="1.2" strokeDasharray="6 6" />
        <circle cx="160" cy="160" r="118" stroke="#f4cf6a" strokeWidth="1" />
        <circle cx="160" cy="160" r="82" stroke="#f4cf6a" strokeWidth="1" strokeDasharray="4 4" />
        {Array.from({ length: 16 }, (_, i) => (
          <path
            key={i}
            d="M160 18 C170 42, 170 64, 160 78 C150 64, 150 42, 160 18 Z"
            stroke="#f4cf6a"
            strokeWidth="1.1"
            fill="#f4cf6a"
            fillOpacity="0.06"
            transform={`rotate(${i * 22.5} 160 160)`}
          />
        ))}
      </svg>

      <svg className="ambient-mandala ambient-mandala-right" viewBox="0 0 320 320" fill="none">
        <circle cx="160" cy="160" r="142" stroke="#f4cf6a" strokeWidth="1.2" strokeDasharray="5 7" />
        <circle cx="160" cy="160" r="105" stroke="#f4cf6a" strokeWidth="1" />
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M160 22 C173 48, 173 72, 160 88 C147 72, 147 48, 160 22 Z"
            stroke="#f4cf6a"
            strokeWidth="1.2"
            fill="#f4cf6a"
            fillOpacity="0.05"
            transform={`rotate(${i * 30} 160 160)`}
          />
        ))}
      </svg>

      {/* Drifting Twilight Akashdeep Sky Lanterns */}
      {SKY_LANTERNS.map((lantern) => (
        <div
          key={lantern.id}
          className={`floating-akashdeep lantern-${lantern.id}`}
          style={{
            left: lantern.left,
            animationDelay: lantern.delay,
            animationDuration: lantern.duration,
            '--lantern-scale': lantern.scale,
          }}
        >
          <span className="akashdeep-halo" />
          <span className="akashdeep-dome" />
          <span className="akashdeep-flame" />
        </div>
      ))}
    </div>
  );
}

export function SacredSilkMarquee() {
  const tickerContent = (
    <>
      <span>॥ श्री गणेशाय नमः ॥</span>
      <span className="marquee-star">✦</span>
      <span>शुभ विवाह — मयंक संग सपना</span>
      <span className="marquee-star">❖</span>
      <span>Shubh Parinayotsav • Jan – Feb 2027</span>
      <span className="marquee-star">✦</span>
      <span>गुलमोहर गार्डन, कादिलपुर, प्रयागराज</span>
      <span className="marquee-star">❖</span>
      <span>होटल सूर्या गैलेक्सी, शुक्लागंज, उन्नाव</span>
      <span className="marquee-star">❖</span>
      <span>सप्रेम निमंत्रण • साहू एवं कुशवाहा परिवार</span>
      <span className="marquee-star">✦</span>
    </>
  );

  return (
    <div className="sacred-silk-marquee" aria-hidden="true">
      <div className="marquee-track">
        <div className="marquee-group">{tickerContent}</div>
        <div className="marquee-group">{tickerContent}</div>
      </div>
    </div>
  );
}
