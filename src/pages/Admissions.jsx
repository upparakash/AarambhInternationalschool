import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Admissions.css'

const steps = [
  { num: '01', icon: '📋', title: 'Fill Application', desc: 'Complete the online or offline admission form with all required details.' },
  { num: '02', icon: '📄', title: 'Submit Documents', desc: 'Submit required documents including birth certificate, previous report cards and photographs.' },
  { num: '03', icon: '🧪', title: 'Assessment / Interaction', desc: 'Children attend a friendly interaction or assessment session (age appropriate).' },
  { num: '04', icon: '📬', title: 'Receive Offer Letter', desc: 'Selected candidates receive an offer letter within 7 working days.' },
  { num: '05', icon: '💳', title: 'Pay Fees', desc: 'Complete fee payment to confirm your ward\'s seat.' },
  { num: '06', icon: '🎓', title: 'Welcome to Aarambh!', desc: 'Your child joins the Aarambh family. Orientation day details shared separately.' },
]

const fees = [
  { grade: 'Nursery & KG', registration: '₹500', admission: '₹8,000', tuition: '₹2,500/month', annual: '₹5,000' },
  { grade: 'Class I – III', registration: '₹500', admission: '₹10,000', tuition: '₹3,000/month', annual: '₹6,000' },
  { grade: 'Class IV – V', registration: '₹500', admission: '₹12,000', tuition: '₹3,500/month', annual: '₹7,000' },
  { grade: 'Class VI – VIII', registration: '₹500', admission: '₹15,000', tuition: '₹4,000/month', annual: '₹8,000' },
]

const docs = [
  'Birth Certificate (original + photocopy)',
  'Previous class Report Card / Transfer Certificate',
  '4 recent passport-size photographs',
  'Aadhaar Card of child and parents',
  'Address proof (electricity bill / rent agreement)',
  'Caste certificate (if applicable, for concession)',
]

export default function Admissions() {
  const [form, setForm] = useState({ name: '', parent: '', email: '', phone: '', grade: '', message: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', parent: '', email: '', phone: '', grade: '', message: '' })
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <div className="admissions-page">
      <div className="page-hero">
        <div className="container">
          <h1>Admissions 2025–26</h1>
          <p>Nursery to Class 8 · Seats filling fast!</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Admissions</span>
          </div>
        </div>
      </div>

      {/* BANNER */}
      <div className="adm-banner">
        <div className="container">
          <span>🎉 Admissions are now open for academic year 2025–26. Limited seats available per class.</span>
          <a href="#apply" className="btn btn-primary" style={{ fontSize: '0.85rem', padding: '8px 20px' }}>Apply Now</a>
        </div>
      </div>

      {/* PROCESS */}
      <section className="adm-process">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Step by Step</span>
            <h2 className="section-title">Admission <span>Process</span></h2>
            <p className="section-subtitle">Simple, transparent and child-friendly process</p>
          </div>
          <div className="steps-grid">
            {steps.map(s => (
              <div className="step-card" key={s.num}>
                <div className="step-num">{s.num}</div>
                <div className="step-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEES */}
      <section className="adm-fees">
        <div className="container">
          <div className="section-header">
            <span className="section-tag red">Transparent Pricing</span>
            <h2 className="section-title">Fee <span>Structure</span></h2>
            <p className="section-subtitle">All figures are indicative for 2025–26 academic year</p>
          </div>
          <div className="fees-table-wrap">
            <table className="fees-table">
              <thead>
                <tr>
                  <th>Class / Grade</th>
                  <th>Registration</th>
                  <th>Admission Fee</th>
                  <th>Tuition Fee</th>
                  <th>Annual Charges</th>
                </tr>
              </thead>
              <tbody>
                {fees.map(f => (
                  <tr key={f.grade}>
                    <td><strong>{f.grade}</strong></td>
                    <td>{f.registration}</td>
                    <td>{f.admission}</td>
                    <td>{f.tuition}</td>
                    <td>{f.annual}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="fees-note">* Fees subject to annual revision. Transport, uniform and books charged separately. Sibling discount of 10% available on tuition fee.</p>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="adm-docs">
        <div className="container">
          <div className="docs-grid">
            <div className="docs-list">
              <span className="section-tag">Checklist</span>
              <h2 className="section-title">Documents <span>Required</span></h2>
              <ul className="doc-items">
                {docs.map(d => (
                  <li key={d}>
                    <span className="doc-check">✓</span> {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="docs-info">
              <div className="info-card">
                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📅</div>
                <h3>Important Dates</h3>
                <div className="date-row"><span>Application Opens</span> <strong>Jan 15, 2025</strong></div>
                <div className="date-row"><span>Last Date to Apply</span> <strong>Mar 31, 2025</strong></div>
                <div className="date-row"><span>Interaction / Assessment</span> <strong>April 5–15, 2025</strong></div>
                <div className="date-row"><span>Offer Letters Sent</span> <strong>April 25, 2025</strong></div>
                <div className="date-row"><span>Fee Submission Deadline</span> <strong>May 15, 2025</strong></div>
                <div className="date-row"><span>School Reopens</span> <strong>July 1, 2025</strong></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="adm-form" id="apply">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Get Started</span>
            <h2 className="section-title">Submit Your <span>Enquiry</span></h2>
            <p className="section-subtitle">Fill in the form and our admissions team will contact you within 24 hours</p>
          </div>
          <div className="form-wrap">
            {sent && <div className="form-success">✅ Thank you! Your enquiry has been received. We'll contact you shortly.</div>}
            <form className="adm-enquiry-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Child's Full Name *</label>
                  <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter child's name" required />
                </div>
                <div className="form-group">
                  <label>Parent / Guardian Name *</label>
                  <input type="text" value={form.parent} onChange={e => setForm({ ...form, parent: e.target.value })} placeholder="Enter parent's name" required />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" required />
                </div>
                <div className="form-group">
                  <label>Phone Number *</label>
                  <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+91 XXXXX XXXXX" required />
                </div>
              </div>
              <div className="form-group">
                <label>Applying for Grade *</label>
                <select value={form.grade} onChange={e => setForm({ ...form, grade: e.target.value })} required>
                  <option value="">Select Grade</option>
                  <option>Nursery</option>
                  <option>KG / LKG / UKG</option>
                  <option>Class I</option>
                  <option>Class II</option>
                  <option>Class III</option>
                  <option>Class IV</option>
                  <option>Class V</option>
                  <option>Class VI</option>
                  <option>Class VII</option>
                  <option>Class VIII</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message / Questions</label>
                <textarea rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Any specific questions or information you'd like to share..." />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>
                Submit Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
