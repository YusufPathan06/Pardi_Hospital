import React, { useEffect, useRef, useState } from 'react';
import './Services.css';

const services = [
  {
    icon: '❤️',
    title: 'Cardiology',
    desc: 'Advanced cardiac care with ECG, echocardiography, and emergency cardiac services.',
    color: '#E63946',
    gradient: 'linear-gradient(135deg, #E63946, #c1121f)',
  },
  {
    icon: '🦴',
    title: 'Orthopedics',
    desc: 'Joint replacement, fracture management, spine care, and sports injury treatment.',
    color: '#005F73',
    gradient: 'linear-gradient(135deg, #0A9396, #005F73)',
  },
  {
    icon: '👶',
    title: 'Maternity & NICU',
    desc: 'Safe deliveries, high-risk pregnancy management, and neonatal intensive care.',
    color: '#F4A261',
    gradient: 'linear-gradient(135deg, #F4A261, #E76F51)',
  },
  {
    icon: '🚑',
    title: 'Emergency & Trauma',
    desc: '24/7 emergency services with fully equipped trauma bay and resuscitation unit.',
    color: '#E9C46A',
    gradient: 'linear-gradient(135deg, #E9C46A, #f4a261)',
  },
  {
    icon: '🔬',
    title: 'Pathology & Lab',
    desc: 'Complete diagnostic lab services with rapid turnaround for all test panels.',
    color: '#457B9D',
    gradient: 'linear-gradient(135deg, #457B9D, #1d3557)',
  },
  {
    icon: '🏥',
    title: 'General Surgery',
    desc: 'Laparoscopic and open surgeries performed by experienced surgical team.',
    color: '#2A9D8F',
    gradient: 'linear-gradient(135deg, #2A9D8F, #264653)',
  },
  {
    icon: '🧠',
    title: 'Neurology',
    desc: 'Diagnosis and treatment of neurological disorders, stroke management.',
    color: '#6A4C93',
    gradient: 'linear-gradient(135deg, #6A4C93, #4a2c77)',
  },
  {
    icon: '👁️',
    title: 'Ophthalmology',
    desc: 'Cataract surgery, retina care, and complete eye health management.',
    color: '#1A936F',
    gradient: 'linear-gradient(135deg, #1A936F, #0d6b50)',
  },
  {
    icon: '🦷',
    title: 'Dental Care',
    desc: 'Complete oral healthcare including implants, braces, and cosmetic dentistry.',
    color: '#118AB2',
    gradient: 'linear-gradient(135deg, #118AB2, #06486a)',
  },
];

const ServiceCard = ({ service, index }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`service-card ${visible ? 'visible' : ''}`}
      style={{ transitionDelay: `${(index % 3) * 0.1}s` }}
    >
      <div className="service-card-inner">
        <div className="service-icon-wrap" style={{ background: `${service.color}18` }}>
          <div className="service-icon-bg" style={{ background: service.gradient }} />
          <span className="service-emoji">{service.icon}</span>
        </div>
        <h3 className="service-title">{service.title}</h3>
        <p className="service-desc">{service.desc}</p>
        <div className="service-arrow" style={{ color: service.color }}>
          Learn more
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
          </svg>
        </div>
      </div>
      <div className="service-hover-bg" style={{ background: service.gradient }} />
    </div>
  );
};

const Services = () => {
  const titleRef = useRef(null);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setTitleVisible(true); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    if (titleRef.current) obs.observe(titleRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="services-section" id="services">
      <div className="container">
        <div ref={titleRef} className={`section-header ${titleVisible ? 'visible' : ''}`}>
          <span className="section-tag">Our Specialties</span>
          <h2 className="section-title">
            Comprehensive Medical<br />
            <span className="title-highlight">Services & Specialties</span>
          </h2>
          <p className="section-sub">
            From emergency trauma care to specialized surgeries, we provide world-class
            treatment across 15+ medical specialties.
          </p>
        </div>

        <div className="services-grid">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
