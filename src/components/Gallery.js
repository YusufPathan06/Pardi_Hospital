import React, { useState, useRef, useEffect } from 'react';
import './Gallery.css';

const galleryItems = [
  { label: 'ICU & Critical Care', icon: '🏥', color: '#005F73', desc: 'State-of-art ICU with monitoring' },
  { label: 'Operation Theatre', icon: '🔬', color: '#E63946', desc: 'Fully equipped OT for all surgeries' },
  { label: 'Labour & Delivery', icon: '👶', color: '#F4A261', desc: 'Safe maternity and NICU facilities' },
  { label: 'Pathology Lab', icon: '🧪', color: '#2A9D8F', desc: 'Complete diagnostic lab services' },
  { label: 'Emergency Bay', icon: '🚑', color: '#6A4C93', desc: '24/7 emergency resuscitation unit' },
  { label: 'OPD Consultation', icon: '🩺', color: '#118AB2', desc: 'Multi-specialty outpatient clinics' },
  { label: 'Patient Wards', icon: '🛏️', color: '#1A936F', desc: 'Comfortable private & general wards' },
  { label: 'Pharmacy', icon: '💊', color: '#E9C46A', desc: 'On-premise 24/7 pharmacy' },
];

const Gallery = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') setActive(null); };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <section className="gallery-section" id="gallery" ref={ref}>
      <div className="container">
        <div className={`section-header ${visible ? 'visible' : ''}`}>
          <span className="section-tag">Our Facilities</span>
          <h2 className="section-title">
            World-Class<br />
            <span className="title-highlight">Infrastructure</span>
          </h2>
          <p className="section-sub">
            Take a virtual tour of Pardi Hospital's modern facilities,
            designed for patient comfort and clinical excellence.
          </p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <div
              key={item.label}
              className={`gallery-item ${visible ? 'visible' : ''}`}
              style={{ transitionDelay: `${i * 0.06}s` }}
              onClick={() => setActive(item)}
            >
              <div className="gallery-item-inner" style={{ background: `${item.color}18` }}>
                <div className="gallery-emoji-bg" style={{ background: `${item.color}22` }}>
                  <span className="gallery-emoji">{item.icon}</span>
                </div>
                <div className="gallery-overlay" style={{ background: `linear-gradient(135deg, ${item.color}ee, ${item.color}cc)` }}>
                  <span className="gallery-emoji-large">{item.icon}</span>
                  <div className="gallery-overlay-label">{item.label}</div>
                  <div className="gallery-overlay-desc">{item.desc}</div>
                  <div className="gallery-zoom-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                      <line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="gallery-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {active && (
        <div className="gallery-modal" onClick={() => setActive(null)}>
          <div className="gallery-modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setActive(null)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
            <div className="modal-icon-wrap" style={{ background: active.color }}>
              <span>{active.icon}</span>
            </div>
            <h3>{active.label}</h3>
            <p>{active.desc}</p>
            <button className="btn-primary" onClick={() => { setActive(null); document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Book a Visit
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
