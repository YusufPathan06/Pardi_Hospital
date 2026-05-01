import React, { useEffect, useRef, useState } from 'react';
import './Stats.css';

const useCountUp = (end, duration = 2000, startOnVisible = false) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!startOnVisible || !started) return;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration, started, startOnVisible]);

  return { count, start: () => setStarted(true) };
};

const StatItem = ({ icon, value, suffix, label, color }) => {
  const ref = useRef(null);
  const { count, start } = useCountUp(value, 2000, true);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); start(); obs.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [start]);

  return (
    <div ref={ref} className={`stat-item ${visible ? 'visible' : ''}`}>
      <div className="stat-icon" style={{ background: color }}>
        <span>{icon}</span>
      </div>
      <div className="stat-value">
        {count}{suffix}
        <span className="stat-plus">+</span>
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const Stats = () => {
  const stats = [
    { icon: '👨‍⚕️', value: 25, suffix: '', label: 'Expert Doctors', color: 'rgba(10,147,150,0.15)' },
    { icon: '🏥', value: 50, suffix: '', label: 'Beds Available', color: 'rgba(233,196,106,0.2)' },
    { icon: '😊', value: 50000, suffix: '', label: 'Patients Treated', color: 'rgba(0,95,115,0.12)' },
    { icon: '⭐', value: 19, suffix: '', label: 'Years of Service', color: 'rgba(244,162,97,0.2)' },
    { icon: '🚑', value: 24, suffix: '/7', label: 'Emergency Care', color: 'rgba(230,57,70,0.12)' },
  ];

  return (
    <section className="stats-section">
      <div className="stats-bg" />
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <StatItem key={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
