import { Link } from 'react-router-dom'
import './About.css'

const values = [
  { icon: '🎯', title: 'Excellence', desc: 'We set high standards and inspire students to continuously strive to be their best.' },
  { icon: '❤️', title: 'Compassion', desc: 'We nurture empathy, kindness and respect for all in our school community.' },
  { icon: '🤝', title: 'Integrity', desc: 'Honesty and ethical behaviour are the foundations of our school culture.' },
  { icon: '🌍', title: 'Global Vision', desc: 'We prepare students to be informed, responsible global citizens.' },
  { icon: '🚀', title: 'Innovation', desc: 'Creative thinking and curiosity are celebrated and encouraged every day.' },
  { icon: '🌱', title: 'Growth', desc: 'Every child is a unique learner and we honour each one\'s individual journey.' },
]

const team = [
  { emoji: '👩‍💼', name: 'Mrs. Deepa Sharma', role: 'Principal', exp: '22 Years Experience' },
  { emoji: '👨‍🏫', name: 'Mr. Arvind Kumar', role: 'Vice Principal', exp: '18 Years Experience' },
  { emoji: '👩‍🔬', name: 'Mrs. Priya Nair', role: 'Head of Sciences', exp: '15 Years Experience' },
  { emoji: '👨‍🎨', name: 'Mr. Rahul Joshi', role: 'Head of Arts', exp: '12 Years Experience' },
]

const milestones = [
  { year: '2010', text: 'School founded with 3 classes and 45 students' },
  { year: '2013', text: 'Received CBSE affiliation and expanded to Class 5' },
  { year: '2016', text: 'New building inaugurated — expanded to Class 8' },
  { year: '2019', text: 'Launched Smart Classroom initiative across all grades' },
  { year: '2022', text: 'Won State Award for Best School Infrastructure' },
  { year: '2025', text: '1200+ students and 45+ faculty members strong' },
]

export default function About() {
  return (
    <div className="about-page">
      <div className="page-hero">
        <div className="container">
          <h1>About Aarambh International School</h1>
          <p>Our story, mission and the people behind our success</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>About Us</span>
          </div>
        </div>
      </div>

      {/* STORY */}
      <section className="about-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-visual">
              <div className="story-card-big">
                <div style={{ fontSize: '6rem', marginBottom: '1rem' }}>🏫</div>
                <h3>15 Years of Excellence</h3>
                <p>Nurturing Minds Since 2010</p>
              </div>
            </div>
            <div className="story-text">
              <span className="section-tag">Our Story</span>
              <h2 className="section-title">Building Futures, <span>One Child at a Time</span></h2>
              <p>
                Aarambh International School was established in 2010 with a simple yet powerful vision —
                to create a learning environment where every child feels valued, inspired and equipped
                to navigate the challenges of the modern world.
              </p>
              <p>
                Starting with just 45 students and three passionate teachers, we have grown into
                a thriving institution of 1200+ students and 45+ faculty members. Our CBSE-affiliated
                curriculum from Nursery to Class 8 is designed to build strong academic foundations
                while nurturing curiosity, creativity and character.
              </p>
              <p>
                Today, Aarambh stands as a testament to what is possible when educators, parents
                and students work together with shared purpose and mutual respect.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VISION MISSION */}
      <section className="about-vm">
        <div className="container">
          <div className="vm-grid">
            <div className="vm-card vision">
              <div className="vm-icon">👁️</div>
              <h3>Our Vision</h3>
              <p>
                To be a leading centre of learning excellence that develops confident, compassionate
                and globally-minded individuals who contribute meaningfully to society.
              </p>
            </div>
            <div className="vm-card mission">
              <div className="vm-icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To provide a stimulating, safe and inclusive environment where every student is
                empowered to discover their unique potential through quality education, innovation
                and character development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">What We Stand For</span>
            <h2 className="section-title">Our Core <span>Values</span></h2>
            <p className="section-subtitle">The principles that guide everything we do at Aarambh</p>
          </div>
          <div className="values-grid">
            {values.map(v => (
              <div className="value-card" key={v.title}>
                <div className="value-icon">{v.icon}</div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MILESTONES */}
      <section className="about-milestones">
        <div className="container">
          <div className="section-header">
            <span className="section-tag red">Our Journey</span>
            <h2 className="section-title">Key <span>Milestones</span></h2>
          </div>
          <div className="timeline">
            {milestones.map((m, i) => (
              <div key={m.year} className={`timeline-item${i % 2 === 0 ? ' left' : ' right'}`}>
                <div className="timeline-dot">{m.year}</div>
                <div className="timeline-content">
                  <p>{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="about-team">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Meet the People</span>
            <h2 className="section-title">Our Leadership <span>Team</span></h2>
            <p className="section-subtitle">Dedicated educators shaping the next generation</p>
          </div>
          <div className="team-grid">
            {team.map(t => (
              <div className="team-card" key={t.name}>
                <div className="team-avatar">{t.emoji}</div>
                <h3>{t.name}</h3>
                <span className="team-role">{t.role}</span>
                <span className="team-exp">{t.exp}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-box">
            <div className="cta-text">
              <h2>Want to Know More?</h2>
              <p>Schedule a school tour and see our facilities first-hand.</p>
            </div>
            <div className="cta-btns">
              <Link to="/contact" className="btn btn-primary">Book a Visit</Link>
              <Link to="/admissions" className="btn btn-outline">Apply Now</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
