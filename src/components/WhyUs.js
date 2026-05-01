import React, { useEffect, useRef, useState } from 'react';
import './WhyUs.css';

const features = [
  {
    icon: '🕐',
    title: '24/7 Emergency',
    desc: 'Round-the-clock emergency services with on-call specialists available at all times.',
  },
  {
    icon: '🔬',
    title: 'Advanced Technology',
    desc: 'State-of-the-art diagnostic equipment for accurate and timely diagnosis.',
  },
  {
    icon: '👩‍⚕️',
    title: 'Expert Medical Team',
    desc: 'Highly qualified and experienced doctors across all major specialties.',
  },
  {
    icon: '💊',
    title: 'Affordable Care',
    desc: 'World-class medical care at accessible prices. Ayushman Bharat & insurance accepted.',
  },
  {
    icon: '📍',
    title: 'Prime NH-8 Location',
    desc: 'Strategically located on National Highway 8, easily accessible from Surat, Vapi & Valsad.',
  },
  {
    icon: '🩺',
    title: 'Comprehensive OPD',
    desc: 'Multi-specialty outpatient services with online and walk-in appointment options.',
  },
];

const WhyUs = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="whyus-section" id="why-us" ref={sectionRef}>
      <div className="whyus-bg-shape" />
      <div className="container">
        <div className="whyus-layout">
          <div className={`whyus-left ${visible ? 'visible' : ''}`}>
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 20 }}>
              Trusted Healthcare<br />
              <span className="title-highlight">Close to Home</span>
            </h2>
            <p style={{ color: 'var(--text-light)', lineHeight: 1.7, marginBottom: 32, fontSize: 16 }}>
              For over 19 years, Pardi Hospital has been the healthcare backbone of South Gujarat's
              NH-8 corridor — from Killa Pardi to Valsad, Vapi, and beyond. We combine international
              standards with the warmth of local care.
            </p>

            <div className="trust-badges">
              <div className="trust-badge">
                <span className="trust-icon">⭐</span>
                <div>
                  <div className="trust-val">4.5 / 5</div>
                  <div className="trust-lbl">Google Rating</div>
                </div>
              </div>
              <div className="trust-badge">
                <span className="trust-icon">✅</span>
                <div>
                  <div className="trust-val">Insurance</div>
                  <div className="trust-lbl">Cashless Accepted</div>
                </div>
              </div>
              <div className="trust-badge">
                <span className="trust-icon">🏥</span>
                <div>
                  <div className="trust-val">Ayushman</div>
                  <div className="trust-lbl">Bharat Empanelled</div>
                </div>
              </div>
            </div>
          </div>

          <div className="whyus-right">
            {features.map((f, i) => (
              <div
                key={f.title}
                className={`feature-card ${visible ? 'visible' : ''}`}
                style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
              >
                <div className="feature-icon">{f.icon}</div>
                <div>
                  <div className="feature-title">{f.title}</div>
                  <div className="feature-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
