import { useState } from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar">
      <div className="nav-top">
        <span>📞 +91 98765 43210 &nbsp;|&nbsp; ✉️ info@aarambhschool.edu.in</span>
        <div className="nav-top-right">
          <span>🕐 Mon–Sat: 8:00 AM – 4:00 PM</span>
          <NavLink to="/admissions" className="btn btn-primary" style={{ padding: '4px 14px', fontSize: '0.75rem' }}>
            Admission Open 2025–26
          </NavLink>
        </div>
      </div>

      <div className="nav-main">
        <NavLink to="/" className="nav-logo" onClick={() => setOpen(false)}>
          <div className="nav-logo-icon">🏫</div>
          <div className="nav-logo-text">
            <span className="school-name">Aarambh International School</span>
            <span className="school-type">Nursery to Class 8 · CBSE Affiliated</span>
          </div>
        </NavLink>

        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? '✕' : '☰'}
        </button>

        <ul className={`nav-links${open ? ' open' : ''}`}>
          {[
            ['/', 'Home'],
            ['/about', 'About Us'],
            ['/academics', 'Academics'],
            ['/admissions', 'Admissions'],
            ['/gallery', 'Gallery'],
            ['/contact', 'Contact'],
          ].map(([path, label]) => (
            <li key={path}>
              <NavLink
                to={path}
                end={path === '/'}
                className={({ isActive }) => isActive ? 'active' : ''}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-cta">
          <NavLink to="/admissions" className="btn btn-primary">Apply Now</NavLink>
        </div>
      </div>
    </nav>
  )
}
