import React, { useState, useEffect, useRef } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    name: 'Md. Haroon Shaikh',
    location: 'Atul, Gujarat',
    rating: 5,
    text: 'I had an accident and was brought to Pardi Hospital. The entire staff acted immediately. Dr. Qureshi was the best doctor I have ever seen — he did everything possible to help me recover. Truly grateful!',
    tag: 'Emergency Care',
  },
  {
    name: 'Priya Patel',
    location: 'Killa Pardi',
    rating: 5,
    text: 'My mother got a hip fracture and was treated by Dr. Keyur Patel. He was well-mannered, gave excellent treatment, and all the staff including nurses and ward boys were very helpful and responsive.',
    tag: 'Orthopedics',
  },
  {
    name: 'Arif Khan',
    location: 'Valsad',
    rating: 5,
    text: 'Treated for pneumonia here and was blown away by the care I received. The doctors and staff were super supportive. Budget-friendly too — best hospital in the Pardi-Vapi corridor without a doubt.',
    tag: 'General Medicine',
  },
  {
    name: 'Sunita Desai',
    location: 'Navsari',
    rating: 5,
    text: 'My wife was admitted under Dr. Quresha M. Qureshi. She gave the best treatment and the nursing staff were amazing. The facilities are good and the hospital is very responsive to patient needs.',
    tag: 'Maternity',
  },
  {
    name: 'Ramesh Bhai',
    location: 'Pardi',
    rating: 5,
    text: 'All staff members work excellently — 10/10 service. The facility provided by doctors and staff was excellent and my recovery was very fast. Very satisfied with all services, also found it budget friendly.',
    tag: 'General Surgery',
  },
];

const Stars = ({ count }) => (
  <div className="stars">
    {[...Array(count)].map((_, i) => (
      <span key={i} className="star">★</span>
    ))}
  </div>
);

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);
  const intervalRef = useRef(null);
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

  const go = (idx) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive(idx);
      setAnimating(false);
    }, 300);
  };

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      go((active + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const t = testimonials[active];

  return (
    <section className="testimonials-section" ref={ref}>
      <div className="container">
        <div className={`section-header ${visible ? 'visible' : ''}`}>
          <span className="section-tag">Patient Stories</span>
          <h2 className="section-title">
            What Our Patients<br />
            <span className="title-highlight">Say About Us</span>
          </h2>
        </div>

        <div className={`testimonial-main ${visible ? 'visible' : ''} ${animating ? 'fading' : ''}`}>
          <div className="testimonial-quote-icon">"</div>
          <div className="testimonial-tag">{t.tag}</div>
          <Stars count={t.rating} />
          <blockquote className="testimonial-text">{t.text}</blockquote>
          <div className="testimonial-author">
            <div className="author-avatar">
              {t.name.charAt(0)}
            </div>
            <div>
              <div className="author-name">{t.name}</div>
              <div className="author-location">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                {t.location}
              </div>
            </div>
          </div>
        </div>

        <div className={`testimonial-dots ${visible ? 'visible' : ''}`}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === active ? 'active' : ''}`}
              onClick={() => go(i)}
            />
          ))}
        </div>

        <div className="testimonial-cards-preview">
          {testimonials.map((item, i) => (
            <div
              key={i}
              className={`preview-card ${i === active ? 'active' : ''}`}
              onClick={() => go(i)}
            >
              <Stars count={item.rating} />
              <p>{item.text.substring(0, 80)}...</p>
              <div className="preview-name">{item.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
