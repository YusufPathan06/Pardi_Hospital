import React, { useState, useRef, useEffect } from 'react';
import toast from 'react-hot-toast';
import './Appointment.css';

const Appointment = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', specialty: '', date: '', time: '', message: ''
  });

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const specialties = [
    'Cardiology', 'Orthopedics', 'Maternity / Gynecology', 'Emergency',
    'General Surgery', 'Pathology / Lab', 'Neurology', 'Ophthalmology',
    'Dental Care', 'General Medicine',
  ];

  const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.specialty || !form.date) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(`Appointment request sent! We'll confirm shortly on ${form.phone}.`);
      setForm({ name: '', phone: '', email: '', specialty: '', date: '', time: '', message: '' });
    }, 1500);
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <section className="appointment-section" id="appointment" ref={ref}>
      <div className="appt-bg" />
      <div className="container">
        <div className="appt-layout">
          <div className={`appt-info ${visible ? 'visible' : ''}`}>
            <span className="section-tag">Book Appointment</span>
            <h2 className="section-title" style={{ textAlign: 'left', color: 'white', marginBottom: 16 }}>
              Get Expert Care<br />
              <span style={{ color: 'var(--accent)' }}>Without the Wait</span>
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, marginBottom: 40, fontSize: 16 }}>
              Book an appointment with our specialists online. Walk-ins always welcome.
              For emergencies, call us directly anytime.
            </p>

            <div className="appt-contact-cards">
              <a href="tel:+919825519383" className="appt-contact-card">
                <div className="appt-contact-icon">📞</div>
                <div>
                  <div className="appt-contact-label">Phone</div>
                  <div className="appt-contact-value">+91 98255 19383</div>
                </div>
              </a>
              <a href="tel:+912602373550" className="appt-contact-card">
                <div className="appt-contact-icon">☎️</div>
                <div>
                  <div className="appt-contact-label">Landline</div>
                  <div className="appt-contact-value">0260 237 3550</div>
                </div>
              </a>
              <a href="https://wa.me/919825519383" target="_blank" rel="noreferrer" className="appt-contact-card">
                <div className="appt-contact-icon">💬</div>
                <div>
                  <div className="appt-contact-label">WhatsApp</div>
                  <div className="appt-contact-value">Message Us</div>
                </div>
              </a>
              <div className="appt-contact-card">
                <div className="appt-contact-icon">📍</div>
                <div>
                  <div className="appt-contact-label">Address</div>
                  <div className="appt-contact-value">NH-8, Swati Colony, Killa Pardi</div>
                </div>
              </div>
            </div>
          </div>

          <div className={`appt-form-wrap ${visible ? 'visible' : ''}`}>
            <div className="appt-form-header">
              <h3>Request an Appointment</h3>
              <p>Fill out the form and we'll call you back to confirm.</p>
            </div>
            <form className="appt-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email (optional)</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                  />
                </div>
                <div className="form-group">
                  <label>Specialty *</label>
                  <select name="specialty" value={form.specialty} onChange={handleChange} required>
                    <option value="">Select Specialty</option>
                    {specialties.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Preferred Date *</label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    min={today}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Preferred Time</label>
                  <select name="time" value={form.time} onChange={handleChange}>
                    <option value="">Any Time</option>
                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Message / Symptoms</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Briefly describe your concern or symptoms..."
                  rows={3}
                />
              </div>

              <button type="submit" className="btn-accent appt-submit" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    Book Appointment
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
