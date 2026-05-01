import React from 'react';
import './Footer.css';

const Footer = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="footer" id="footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                  <circle cx="18" cy="18" r="18" fill="url(#footerLogoGrad)" />
                  <rect x="15" y="8" width="6" height="20" rx="3" fill="white" />
                  <rect x="8" y="15" width="20" height="6" rx="3" fill="white" />
                  <defs>
                    <linearGradient id="footerLogoGrad" x1="0" y1="0" x2="36" y2="36">
                      <stop offset="0%" stopColor="#0A9396" />
                      <stop offset="100%" stopColor="#005F73" />
                    </linearGradient>
                  </defs>
                </svg>
                <div>
                  <span className="footer-logo-name">Pardi Hospital</span>
                  <span className="footer-logo-sub">Killa Pardi, Valsad</span>
                </div>
              </div>
              <p className="footer-desc">
                Your health, our commitment. Providing trusted, affordable, and expert
                medical care to South Gujarat for over 19 years on NH-8.
              </p>
              <div className="footer-social">
                <a href="https://www.instagram.com/pardihospital/" target="_blank" rel="noreferrer" className="social-btn" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </a>
                <a href="https://wa.me/919825519383" target="_blank" rel="noreferrer" className="social-btn" aria-label="WhatsApp">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.108.549 4.084 1.512 5.806L.05 22.8a.5.5 0 0 0 .612.612l4.993-1.462A11.94 11.94 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.003-1.367l-.357-.212-3.707 1.085 1.085-3.707-.212-.357A9.818 9.818 0 0 1 12 2.182c5.422 0 9.818 4.396 9.818 9.818s-4.396 9.818-9.818 9.818z"/>
                  </svg>
                </a>
                <a href="tel:+919825519383" className="social-btn" aria-label="Call">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.25a2 2 0 0 1 1.78-2.18h3.06a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6.29 6.29l1.43-1.43a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.04z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                {[
                  ['Home', 'home'], ['Services', 'services'], ['Our Doctors', 'doctors'],
                  ['Why Choose Us', 'why-us'], ['Gallery', 'gallery'], ['Book Appointment', 'appointment']
                ].map(([label, id]) => (
                  <li key={label}><button onClick={() => scrollTo(id)}>{label}</button></li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Specialties</h4>
              <ul>
                {['Cardiology', 'Orthopedics', 'Maternity & NICU', 'Emergency & Trauma',
                  'General Surgery', 'Pathology Lab', 'Neurology', 'Ophthalmology'].map(s => (
                  <li key={s}><span>{s}</span></li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact & Hours</h4>
              <div className="footer-contacts">
                <div className="footer-contact-item">
                  <span className="fc-icon">📞</span>
                  <div>
                    <a href="tel:+919825519383">+91 98255 19383</a>
                    <a href="tel:+912602373550">0260 237 3550</a>
                  </div>
                </div>
                <div className="footer-contact-item">
                  <span className="fc-icon">📍</span>
                  <p>NH-8, Swati Colony, Killa Pardi, Valsad – 396125, Gujarat</p>
                </div>
                <div className="footer-contact-item">
                  <span className="fc-icon">🕐</span>
                  <div>
                    <span className="hours-open">Open 24/7</span>
                    <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Emergency always available</span>
                  </div>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Pardi+Hospital+NH-8+Killa+Pardi"
                target="_blank"
                rel="noreferrer"
                className="footer-map-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                View on Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p>© {new Date().getFullYear()} Pardi Hospital, Killa Pardi. All rights reserved.</p>
            <p>NH-8, Swati Colony, Killa Pardi, Valsad – 396125, Gujarat, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
