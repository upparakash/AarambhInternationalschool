import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-logo">
              <div className="logo-icon">🏫</div>
              <span className="logo-name">Aarambh International School</span>
            </div>
            <p>
              Nurturing young minds from Nursery to Class 8 with excellence,
              values, and a passion for learning. Where every student's journey begins.
            </p>
            <div className="footer-socials">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="YouTube">▶</a>
              <a href="#" aria-label="Twitter">𝕏</a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/academics">Academics</Link></li>
              <li><Link to="/admissions">Admissions</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Programs</h4>
            <ul>
              <li><Link to="/academics">Nursery & KG</Link></li>
              <li><Link to="/academics">Classes I – III</Link></li>
              <li><Link to="/academics">Classes IV – V</Link></li>
              <li><Link to="/academics">Classes VI – VIII</Link></li>
              <li><Link to="/admissions">Fee Structure</Link></li>
              <li><Link to="/admissions">Scholarships</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <div className="contact-item">
              <span>📍</span>
              <span>123 School Road, Knowledge Park,<br />New Delhi – 110001</span>
            </div>
            <div className="contact-item">
              <span>📞</span>
              <span><a href="tel:+919876543210">+91 98765 43210</a></span>
            </div>
            <div className="contact-item">
              <span>✉️</span>
              <span><a href="mailto:info@aarambhschool.edu.in">info@aarambhschool.edu.in</a></span>
            </div>
            <div className="contact-item">
              <span>🕐</span>
              <span>Mon–Sat: 8:00 AM – 4:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span>© 2025 Aarambh International School. All Rights Reserved.</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
