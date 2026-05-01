import React from 'react';
import './Emergency.css';

const Emergency = () => (
  <section className="emergency-section">
    <div className="emergency-bg" />
    <div className="container">
      <div className="emergency-layout">
        <div className="emergency-left">
          <div className="emergency-icon-big">🚨</div>
          <div>
            <h2 className="emergency-title">
              Medical Emergency?<br />
              <span>We're Here 24/7</span>
            </h2>
            <p className="emergency-sub">
              Our emergency team is always on standby. Don't wait — call us immediately
              for any medical emergency. Located on NH-8, Killa Pardi, we're minutes away.
            </p>
          </div>
        </div>
        <div className="emergency-right">
          <a href="tel:+919825519383" className="emergency-cta-btn primary">
            <div className="emergency-pulse-wrap">
              <span className="e-pulse" />
              <span className="e-pulse delay" />
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.25a2 2 0 0 1 1.78-2.18h3.06a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6.29 6.29l1.43-1.43a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.04z"/>
              </svg>
            </div>
            <div>
              <div className="e-btn-label">Call Now</div>
              <div className="e-btn-num">+91 98255 19383</div>
            </div>
          </a>
          <a
            href="https://maps.google.com/?q=Pardi+Hospital+Killa+Pardi"
            target="_blank"
            rel="noreferrer"
            className="emergency-cta-btn secondary"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <div>
              <div className="e-btn-label">Get Directions</div>
              <div className="e-btn-num">NH-8, Killa Pardi</div>
            </div>
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Emergency;
