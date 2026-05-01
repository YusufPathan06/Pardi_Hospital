import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import './Hero.css';

const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 1000);
    camera.position.z = 30;

    // DNA Helix / Medical particles
    const particleCount = 2000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const c1 = new THREE.Color('#0A9396');
    const c2 = new THREE.Color('#E9C46A');
    const c3 = new THREE.Color('#ffffff');

    for (let i = 0; i < particleCount; i++) {
      const t = (i / particleCount) * Math.PI * 12;
      const r = 8 + Math.sin(t * 0.3) * 4;
      const isHelix = i < particleCount * 0.4;
      const isHelix2 = i >= particleCount * 0.4 && i < particleCount * 0.8;

      if (isHelix) {
        positions[i * 3] = Math.cos(t) * r;
        positions[i * 3 + 1] = (i / particleCount) * 50 - 25;
        positions[i * 3 + 2] = Math.sin(t) * r;
        c1.toArray(colors, i * 3);
      } else if (isHelix2) {
        positions[i * 3] = Math.cos(t + Math.PI) * r;
        positions[i * 3 + 1] = (i / particleCount) * 50 - 25;
        positions[i * 3 + 2] = Math.sin(t + Math.PI) * r;
        c2.toArray(colors, i * 3);
      } else {
        positions[i * 3] = (Math.random() - 0.5) * 60;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 30 - 15;
        c3.toArray(colors, i * 3);
      }
      sizes[i] = Math.random() * 2 + 0.5;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      size: 0.25,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      particles.rotation.y += 0.003;
      particles.rotation.x += 0.001;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!canvas) return;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  const scrollToAppointment = () => {
    document.getElementById('appointment')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToServices = () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="hero-overlay" />

      <div className="hero-content container">
        <div className="hero-badge">
          <span className="badge-dot" />
          24/7 Emergency Care Available
        </div>

        <h1 className="hero-title">
          Your Health,<br />
          <span className="hero-title-accent">Our Commitment</span>
        </h1>

        <p className="hero-desc">
          Killa Pardi's most trusted multispecialty hospital. Expert doctors, advanced technology,
          and compassionate care — all under one roof on NH-8.
        </p>

        <div className="hero-quick-links">
          {['Cardiology', 'Orthopedics', 'Maternity', 'Emergency', 'Pathology'].map(spec => (
            <span key={spec} className="quick-link">{spec}</span>
          ))}
        </div>

        <div className="hero-actions">
          <button className="btn-accent" onClick={scrollToAppointment}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            Book Appointment
          </button>
          <button className="btn-hero-secondary" onClick={scrollToServices}>
            Explore Services
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </button>
        </div>

        <div className="hero-emergency">
          <div className="emergency-pulse">
            <span className="pulse-ring" />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.65 3.25a2 2 0 0 1 1.78-2.18h3.06a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.37a16 16 0 0 0 6.29 6.29l1.43-1.43a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.04z"/>
            </svg>
          </div>
          <div>
            <div className="emergency-label">Emergency Helpline</div>
            <a href="tel:+919825519383" className="emergency-number">+91 98255 19383</a>
          </div>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;
