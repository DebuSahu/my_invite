import React, { useEffect, useState } from 'react';
import { Check, Copy, Flower2, Heart, Send, Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { ROYAL_PHOTOS } from '../data/illustrations';

const STORAGE_KEY = 'mayank_sapna_blessings_v1';

export default function BlessingsSection({ onShowerFlowers, datesRevealed = false }) {
  const [guestName, setGuestName] = useState('');
  const [attendingEvent, setAttendingEvent] = useState('Both Celebrations');
  const [guestCount, setGuestCount] = useState('2');
  const [message, setMessage] = useState('');
  const [blessings, setBlessings] = useState([]);
  const [submittedBanner, setSubmittedBanner] = useState(false);
  const [copiedRsvp, setCopiedRsvp] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setBlessings(parsed);
      }
    } catch {
      // ignore storage failures
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim() || !message.trim()) return;

    const entry = {
      id: Date.now(),
      name: guestName.trim(),
      attending: attendingEvent,
      guests: guestCount,
      text: message.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const updated = [entry, ...blessings].slice(0, 12);
    setBlessings(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage quota errors
    }

    setGuestName('');
    setMessage('');
    setSubmittedBanner(true);
    onShowerFlowers();
    window.setTimeout(() => setSubmittedBanner(false), 3800);
  };

  const handleCopySummary = () => {
    const nameStr = guestName.trim() || 'Well-wisher';
    const msgStr =
      message.trim() ||
      '॥ श्री गणेशाय नमः ॥ Heartiest congratulations & blessings to Mayank & Sapna!';
    const summary = `॥ शुभ विवाह आशीर्वाद एवं RSVP ॥\nFrom: ${nameStr} (${guestCount} Guest${
      guestCount === '1' ? '' : 's'
    })\nAttending: ${attendingEvent}\nBlessing: ${msgStr}`;

    navigator.clipboard?.writeText(summary).then(() => {
      setCopiedRsvp(true);
      window.setTimeout(() => setCopiedRsvp(false), 2600);
    });
  };

  return (
    <section id="blessings" className="section-block blessings-section reveal-block">
      <div className="container">
        <div className="section-heading-wrap">
          <p className="section-sanskrit-tag">॥ शुभाशीर्वाद एवं सद्भावना ॥</p>
          <h2 className="section-title">Shower Your Blessings &amp; RSVP</h2>
          <p className="section-subtitle">
            Offer your Aashirwad for Mayank &amp; Sapna and let the Sahu &amp; Kushwaha families
            know you will be joining the celebrations.
          </p>
        </div>

        <div className="blessings-layout">
          {/* Interactive RSVP & Aashirwad Form */}
          <form className="blessing-form-card" onSubmit={handleSubmit}>
            <div className="form-header-bar">
              <Flower2 size={20} />
              <h3>Offer Aashirwad • आशीर्वाद भेजें</h3>
            </div>

            <div className="form-field">
              <label htmlFor="guest-name">Your Name / Family Name</label>
              <input
                id="guest-name"
                type="text"
                required
                maxLength={80}
                placeholder="e.g., Shri Verma Family"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
              />
            </div>

            <div className="form-two-col">
              <div className="form-field">
                <label htmlFor="attending-event">Joining Celebration</label>
                <select
                  id="attending-event"
                  value={attendingEvent}
                  onChange={(e) => setAttendingEvent(e.target.value)}
                >
                  <option value="Both Celebrations">All Celebrations (Mehndi, Haldi, Vivah &amp; Reception)</option>
                  <option value="Shubh Mehndi">
                    {datesRevealed ? 'Shubh Mehndi (31 Jan 2027)' : 'Shubh Mehndi'}
                  </option>
                  <option value="Shubh Haldi">
                    {datesRevealed ? 'Shubh Haldi (1 Feb 2027)' : 'Shubh Haldi'}
                  </option>
                  <option value="Shubh Vivah">
                    {datesRevealed ? 'Shubh Vivah (2 Feb 2027)' : 'Shubh Vivah'}
                  </option>
                  <option value="Grand Reception">
                    {datesRevealed ? 'Reception (5 Feb 2027)' : 'Grand Reception'}
                  </option>
                  <option value="Sending Blessings from Afar">Sending Blessings from Afar</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="guest-count">Family Members</label>
                <select
                  id="guest-count"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5+">5+ Family Members</option>
                </select>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="blessing-msg">Your Sacred Blessing / Message</label>
              <div className="preset-chips">
                {WEDDING_DATA.blessingPresets.map((preset, index) => (
                  <button
                    key={index}
                    type="button"
                    className="preset-chip-btn"
                    onClick={() => setMessage(preset)}
                  >
                    + Sacred Wish {index + 1}
                  </button>
                ))}
              </div>
              <textarea
                id="blessing-msg"
                rows={3}
                required
                maxLength={280}
                placeholder="Write your heartfelt blessings for Mayank & Sapna..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div className="form-actions-row">
              <button type="submit" className="btn-royal-gold">
                <Send size={16} />
                <span>Send Blessing &amp; Shower Flowers</span>
              </button>
              <button type="button" className="btn-card-outline" onClick={handleCopySummary}>
                {copiedRsvp ? <Check size={16} /> : <Copy size={16} />}
                <span>{copiedRsvp ? 'Copied for WhatsApp!' : 'Copy RSVP Message'}</span>
              </button>
            </div>

            {submittedBanner && (
              <div className="blessing-toast" role="status">
                <Sparkles size={16} />
                <span>शुभम् भवतु! Your sacred blessing has been added to the Royal Ledger.</span>
              </div>
            )}
          </form>

          {/* Sacred Pushpa Varsha & Blessings Ledger */}
          <div className="blessings-ledger-card">
            <div className="pushpa-box">
              <div className="kalash-halo-stage">
                <img
                  src={ROYAL_PHOTOS.kalashWelcome}
                  alt="AI illustrated sacred Purna Kalash flanked by glowing brass diyas"
                  loading="lazy"
                  decoding="async"
                  className="blessings-kalash-gif"
                />
              </div>
              <h4>Interactive Pushpa Varsha</h4>
              <p>
                Celebrate the auspicious bond of Mayank &amp; Sapna with a traditional floral
                blessing shower across the screen.
              </p>
              <button type="button" className="btn-royal-gold" onClick={onShowerFlowers}>
                <Sparkles size={17} />
                <span>पुष्प वर्षा • Shower Sacred Petals</span>
              </button>
            </div>

            <div className="ledger-scroll-area">
              <h4 className="ledger-title">
                <Heart size={16} />
                <span>Royal Blessings Ledger ({blessings.length})</span>
              </h4>

              {blessings.length === 0 ? (
                <div className="ledger-empty">
                  <p className="empty-sanskrit">॥ मंगलमयी शुभकामनाएँ ॥</p>
                  <p>
                    Be the first to inscribe your heartfelt Aashirwad for Mayank &amp; Sapna on
                    this sacred wedding scroll.
                  </p>
                </div>
              ) : (
                <ul className="ledger-list">
                  {blessings.map((item) => (
                    <li key={item.id} className="ledger-item">
                      <div className="ledger-item-head">
                        <strong>{item.name}</strong>
                        <span className="ledger-badge">{item.attending}</span>
                      </div>
                      <p className="ledger-text">&ldquo;{item.text}&rdquo;</p>
                      <span className="ledger-meta">
                        {item.guests} Guest{item.guests === '1' ? '' : 's'} &bull; {item.createdAt}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
