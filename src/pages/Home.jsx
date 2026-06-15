import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import './Home.css'

const slides = [
  {
    bg: 'linear-gradient(135deg, #001f5b 0%, #003087 50%, #1a4fa0 100%)',
    tag: 'Welcome to Aarambh',
    title: 'Where Every Child\'s\nJourney Begins',
    subtitle: 'Nurturing Excellence from Nursery to Class 8 with CBSE Curriculum',
    btnPrimary: { label: 'Apply for Admission', to: '/admissions' },
    btnSecondary: { label: 'Explore School', to: '/about' },
    emoji: '🎓',
  },
  {
    bg: 'linear-gradient(135deg, #7a0000 0%, #CC0000 50%, #e63030 100%)',
    tag: 'Academic Excellence',
    title: 'Shaping Future\nLeaders of Tomorrow',
    subtitle: 'Holistic education blending academics, arts, sports & life skills',
    btnPrimary: { label: 'View Academics', to: '/academics' },
    btnSecondary: { label: 'See Gallery', to: '/gallery' },
    emoji: '🌟',
  },
  {
    bg: 'linear-gradient(135deg, #003087 0%, #1a4fa0 40%, #CC0000 100%)',
    tag: 'Admissions Open',
    title: 'Enroll Your Child\nFor 2025–26',
    subtitle: 'Limited seats available — secure your child\'s future today',
    btnPrimary: { label: 'Start Application', to: '/admissions' },
    btnSecondary: { label: 'Contact Us', to: '/contact' },
    emoji: '📚',
  },
]

const stats = [
  { icon: '🏫', number: 15, suffix: '+', label: 'Years of Excellence' },
  { icon: '👩‍🎓', number: 1200, suffix: '+', label: 'Alumni & Students' },
  { icon: '👨‍🏫', number: 45, suffix: '+', label: 'Expert Faculty' },
  { icon: '🏆', number: 98, suffix: '%', label: 'Success Rate' },
]

const features = [
  { icon: '📖', title: 'CBSE Curriculum', desc: 'Structured learning aligned with CBSE standards from Nursery to Class 8.' },
  { icon: '🎨', title: 'Arts & Culture', desc: 'Music, dance, painting and theatre to bring out the creative genius in every child.' },
  { icon: '⚽', title: 'Sports Excellence', desc: 'State-of-the-art sports facilities with professional coaching.' },
  { icon: '💻', title: 'Smart Classrooms', desc: 'Technology-integrated teaching with digital boards and e-learning tools.' },
  { icon: '🔬', title: 'Science Labs', desc: 'Fully equipped labs for hands-on experiments and scientific thinking.' },
  { icon: '🛡️', title: 'Safe Environment', desc: 'CCTV surveillance, trained staff and strict safety protocols at all times.' },
]

const testimonials = [
  { stars: 5, text: '"The teachers at Aarambh truly care about each child. My son has grown so much academically and socially. Best decision we ever made!"', author: 'Mrs. Priya Sharma', role: 'Parent of Aryan, Class 5' },
  { stars: 5, text: '"The school provides a perfect balance of studies and extracurriculars. Our daughter loves coming to school every single day!"', author: 'Mr. Rajesh Gupta', role: 'Parent of Ananya, Class 3' },
  { stars: 5, text: '"Excellent infrastructure, dedicated faculty and a wonderful learning environment. Aarambh truly stands apart!"', author: 'Mrs. Sunita Verma', role: 'Parent of Ishaan, Class 7' },
]

function CountUp({ target, suffix }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0
        const step = Math.ceil(target / 60)
        const timer = setInterval(() => {
          start += step
          if (start >= target) { setCount(target); clearInterval(timer) }
          else setCount(start)
        }, 25)
        observer.disconnect()
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])
  return <span ref={ref}>{count}{suffix}</span>
}

export default function Home() {
  const [slide, setSlide] = useState(0)
  const [tIdx, setTIdx] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % slides.length), 5000)
    return () => clearInterval(t)
  }, [])
  useEffect(() => {
    const t = setInterval(() => setTIdx(i => (i + 1) % testimonials.length), 4000)
    return () => clearInterval(t)
  }, [])

  const s = slides[slide]

  return (
    <div className="home">
      {/* HERO */}
      <section className="home-hero" style={{ background: s.bg }}>
        <div className="hero-content container">
          <div className="hero-text">
            <span className="hero-tag">{s.tag}</span>
            <h1 className="hero-title">{s.title}</h1>
            <p className="hero-subtitle">{s.subtitle}</p>
            <div className="hero-btns">
              <Link to={s.btnPrimary.to} className="btn btn-primary">{s.btnPrimary.label}</Link>
              <Link to={s.btnSecondary.to} className="btn btn-outline">{s.btnSecondary.label}</Link>
            </div>
          </div>
          <div className="hero-emoji">{s.emoji}</div>
        </div>
        <div className="hero-dots">
          {slides.map((_, i) => (
            <button key={i} className={`hdot${i === slide ? ' active' : ''}`} onClick={() => setSlide(i)} />
          ))}
        </div>
      </section>

      {/* NOTICE BAND */}
      <div className="notice-band">
        <div className="container">
          <span className="notice-label">🔔 Notice</span>
          <span className="notice-text">Admissions Open for 2025–26 | Annual Sports Day – March 28, 2025 | Science Exhibition – April 5, 2025</span>
        </div>
      </div>

      {/* STATS */}
      <section className="home-stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map(s => (
              <div className="stat-card" key={s.label}>
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-number"><CountUp target={s.number} suffix={s.suffix} /></div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="home-about">
        <div className="container">
          <div className="about-grid">
            <div className="about-visual">
              <div className="about-main-card">
                <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🏫</div>
                <h3>Aarambh International School</h3>
                <p>Est. 2010 · CBSE Affiliated</p>
              </div>
              <div className="about-badges">
                <div className="badge"><span>🏆</span> CBSE Topper School</div>
                <div className="badge"><span>⭐</span> 4.9 Google Rating</div>
              </div>
            </div>
            <div className="about-text">
              <div className="section-tag">About Our School</div>
              <h2 className="section-title">A Place Where <span>Dreams Take Shape</span></h2>
              <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem', lineHeight: 1.8 }}>
                Founded in 2010, Aarambh International School has been a beacon of quality education
                in the heart of Delhi. Our CBSE-affiliated institution offers a comprehensive curriculum
                from Nursery through Class 8, blending academic rigour with holistic development.
              </p>
              <p style={{ color: 'var(--text-light)', marginBottom: '2rem', lineHeight: 1.8 }}>
                Our experienced faculty, state-of-the-art infrastructure, and child-centred approach
                ensure every student reaches their full potential — academically, creatively, and personally.
              </p>
              <div className="about-pills">
                {['CBSE Curriculum', 'Experienced Faculty', 'Smart Classrooms', 'Safe Campus'].map(p => (
                  <span key={p} className="pill">{p}</span>
                ))}
              </div>
              <Link to="/about" className="btn btn-blue" style={{ marginTop: '2rem' }}>Learn More About Us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="home-features">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-title">Everything Your Child <span>Needs to Thrive</span></h2>
            <p className="section-subtitle">A complete ecosystem for academic excellence and personal growth</p>
          </div>
          <div className="features-grid">
            {features.map(f => (
              <div className="feature-card" key={f.title}>
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLASSES PREVIEW */}
      <section className="home-classes">
        <div className="container">
          <div className="section-header">
            <span className="section-tag red">Academic Programs</span>
            <h2 className="section-title">Programs from <span>Nursery to Class 8</span></h2>
            <p className="section-subtitle">Age-appropriate curriculum for every stage of learning</p>
          </div>
          <div className="classes-grid">
            {[
              { icon: '🌱', stage: 'Nursery & KG', range: 'Age 3–5 years', desc: 'Play-based learning, phonics, numbers, creativity and social skills development.' },
              { icon: '📗', stage: 'Primary (I–III)', range: 'Age 6–8 years', desc: 'Foundation subjects, reading, writing and mathematical thinking.' },
              { icon: '📘', stage: 'Middle (IV–V)', range: 'Age 9–10 years', desc: 'Deeper subject exploration, science experiments and projects.' },
              { icon: '📙', stage: 'Upper (VI–VIII)', range: 'Age 11–13 years', desc: 'CBSE curriculum with specialised subjects, labs and competitive prep.' },
            ].map(c => (
              <div className="class-card" key={c.stage}>
                <div className="class-icon">{c.icon}</div>
                <h3>{c.stage}</h3>
                <span className="class-range">{c.range}</span>
                <p>{c.desc}</p>
                <Link to="/academics" className="class-link">View Details →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="home-testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Parent Reviews</span>
            <h2 className="section-title">What Our <span>Families Say</span></h2>
          </div>
          <div className="testimonials-wrapper">
            {testimonials.map((t, i) => (
              <div key={i} className={`tcard${i === tIdx ? ' active' : ''}`}>
                <div className="tcard-stars">{'⭐'.repeat(t.stars)}</div>
                <p className="tcard-text">{t.text}</p>
                <div className="tcard-author">
                  <strong>{t.author}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            ))}
            <div className="t-dots">
              {testimonials.map((_, i) => (
                <button key={i} className={`tdot${i === tIdx ? ' active' : ''}`} onClick={() => setTIdx(i)} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="home-cta">
        <div className="container">
          <div className="cta-box">
            <div className="cta-text">
              <h2>Ready to Join the Aarambh Family?</h2>
              <p>Give your child the best foundation for a bright future. Admissions now open for 2025–26.</p>
            </div>
            <div className="cta-btns">
              <Link to="/admissions" className="btn btn-primary">Apply Now</Link>
              <Link to="/contact" className="btn btn-outline">Book a Visit</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
