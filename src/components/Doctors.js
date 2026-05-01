import React, { useEffect, useRef, useState } from 'react';
import './Doctors.css';

const doctors = [
  {
    name: 'Dr. M. Qureshi',
    specialty: 'Internal Medicine & Emergency',
    experience: '20+ Years',
    available: 'Mon–Sat',
    emoji: '👨‍⚕️',
    color: '#005F73',
    bg: 'linear-gradient(135deg, #005F73, #0A9396)',
  },
  {
    name: 'Dr. Keyur Patel',
    specialty: 'Orthopedics & Trauma Surgery',
    experience: '15+ Years',
    available: 'Mon–Fri',
    emoji: '🦴',
    color: '#E63946',
    bg: 'linear-gradient(135deg, #E63946, #c1121f)',
  },
  {
    name: 'Dr. Quresha M. Qureshi',
    specialty: 'Gynaecology & Maternity',
    experience: '18+ Years',
    available: 'Tue–Sun',
    emoji: '👩‍⚕️',
    color: '#F4A261',
    bg: 'linear-gradient(135deg, #F4A261, #E76F51)',
  },
  {
    name: 'Dr. Sharma',
    specialty: 'Cardiology',
    experience: '12+ Years',
    available: 'Mon–Sat',
    emoji: '❤️',
    color: '#2A9D8F',
    bg: 'linear-gradient(135deg, #2A9D8F, #264653)',
  },
];

const DoctorCard = ({ doctor, index, visible }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={`doctor-card ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${index * 0.12}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`doctor-card-inner ${hovered ? 'flipped' : ''}`}>
        {/* Front */}
        <div className="doctor-front">
          <div className="doctor-avatar" style={{ background: doctor.bg }}>
            <span>{doctor.emoji}</span>
          </div>
          <div className="doctor-info">
            <div className="doctor-name">{doctor.name}</div>
            <div className="doctor-spec" style={{ color: doctor.color }}>{doctor.specialty}</div>
            <div className="doctor-exp">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              {doctor.experience} Experience
            </div>
          </div>
        </div>
        {/* Back */}
        <div className="doctor-back" style={{ background: doctor.bg }}>
          <div className="back-emoji">{doctor.emoji}</div>
          <div className="back-name">{doctor.name}</div>
          <div className="back-spec">{doctor.specialty}</div>
          <div className="back-avail">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            OPD: {doctor.available}
          </div>
          <button className="btn-back-cta" onClick={() => document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' })}>
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

const Doctors = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="doctors-section" id="doctors">
      <div className="container" ref={ref}>
        <div className={`section-header ${visible ? 'visible' : ''}`}>
          <span className="section-tag">Our Medical Team</span>
          <h2 className="section-title">
            Meet Our Expert<br />
            <span className="title-highlight">Doctors</span>
          </h2>
          <p className="section-sub">
            Hover over a card to see availability and book directly with our specialists.
          </p>
        </div>
        <div className="doctors-grid">
          {doctors.map((d, i) => (
            <DoctorCard key={d.name} doctor={d} index={i} visible={visible} />
          ))}
        </div>
        <div className={`doctors-cta ${visible ? 'visible' : ''}`}>
          <p>Need help finding the right specialist?</p>
          <a href="tel:+919825519383" className="btn-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.25a2 2 0 0 1 1.78-2.18h3.06a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6.29 6.29l1.43-1.43a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.04z"/>
            </svg>
            Call Our Help Desk
          </a>
        </div>
      </div>
    </section>
  );
};

export default Doctors;
