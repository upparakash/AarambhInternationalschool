import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <div className="contact-page">
      <div className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Reach out anytime!</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Contact</span>
          </div>
        </div>
      </div>

      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* INFO */}
            <div className="contact-info">
              <h2 className="section-title">Get in <span>Touch</span></h2>
              <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: 1.8 }}>
                Have questions about admissions, academics or school activities?
                Our team is here to help. Drop us a message or visit us during school hours.
              </p>

              <div className="info-items">
                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div>
                    <h4>School Address</h4>
                    <p>123 School Road, Knowledge Park,<br />New Delhi – 110001, India</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">📞</div>
                  <div>
                    <h4>Phone Numbers</h4>
                    <p><a href="tel:+919876543210">+91 98765 43210</a> (General)</p>
                    <p><a href="tel:+919876543211">+91 98765 43211</a> (Admissions)</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">✉️</div>
                  <div>
                    <h4>Email</h4>
                    <p><a href="mailto:info@aarambhschool.edu.in">info@aarambhschool.edu.in</a></p>
                    <p><a href="mailto:admissions@aarambhschool.edu.in">admissions@aarambhschool.edu.in</a></p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">🕐</div>
                  <div>
                    <h4>Office Hours</h4>
                    <p>Monday – Friday: 8:00 AM – 4:00 PM</p>
                    <p>Saturday: 8:00 AM – 1:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <h4>Follow Us</h4>
                <div className="social-row">
                  {[
                    { label: 'Facebook', icon: 'f', color: '#003087' },
                    { label: 'Instagram', icon: '📷', color: '#CC0000' },
                    { label: 'YouTube', icon: '▶', color: '#1a4fa0' },
                    { label: 'WhatsApp', icon: '💬', color: '#1a7a3a' },
                  ].map(s => (
                    <a key={s.label} href="#" className="soc-btn" style={{ background: s.color }} aria-label={s.label}>
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* FORM */}
            <div className="contact-form-wrap">
              <div className="contact-form-card">
                <h3>Send us a Message</h3>
                {sent && <div className="form-success">✅ Message sent! We'll get back to you within 24 hours.</div>}
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Your Name *</label>
                      <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name" required />
                    </div>
                    <div className="form-group">
                      <label>Email *</label>
                      <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone</label>
                      <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" />
                    </div>
                    <div className="form-group">
                      <label>Subject *</label>
                      <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required>
                        <option value="">Select topic</option>
                        <option>Admission Enquiry</option>
                        <option>Fee Information</option>
                        <option>Academic Query</option>
                        <option>School Visit</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Message *</label>
                    <textarea rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Write your message here..." required />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="map-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Find Us</span>
            <h2 className="section-title">Our <span>Location</span></h2>
          </div>
          <div className="map-placeholder">
            <div className="map-icon">📍</div>
            <h3>123 School Road, Knowledge Park, New Delhi</h3>
            <p>Interactive map will be embedded here with Google Maps</p>
            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn btn-blue">
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag red">FAQ</span>
            <h2 className="section-title">Common <span>Questions</span></h2>
          </div>
          <div className="faq-grid">
            {[
              ['What are the school timings?', 'School timings are 8:00 AM to 2:30 PM for Classes I–VIII. Nursery and KG timings are 8:30 AM to 12:30 PM.'],
              ['Is transport facility available?', 'Yes, we have a fleet of GPS-tracked school buses covering major areas of Delhi. Contact the transport office for routes and fees.'],
              ['What is the student-teacher ratio?', 'We maintain a healthy ratio of 25:1 to ensure personalised attention for every student.'],
              ['When do admissions open?', 'Admissions for each academic year typically open in January. Notifications are sent via our website and WhatsApp.'],
              ['Are there scholarships available?', 'Yes, merit-based and need-based scholarships are available. Contact the admissions office for eligibility criteria.'],
              ['What extracurricular activities are offered?', 'We offer sports, music, dance, art, coding, robotics, debate, yoga and various clubs for students at all grade levels.'],
            ].map(([q, a]) => (
              <div className="faq-card" key={q}>
                <h4>❓ {q}</h4>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
