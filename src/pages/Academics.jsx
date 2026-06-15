import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Academics.css'

const programs = [
  {
    id: 'nursery',
    icon: '🌱',
    title: 'Nursery & KG',
    subtitle: 'Age 3–5 Years',
    color: 'green',
    desc: 'Our early years program lays the foundation for a lifelong love of learning. Through play, exploration and gentle guidance, children develop language, social skills and early numeracy.',
    subjects: ['Language & Literacy', 'Number Concepts', 'Creative Arts', 'Music & Movement', 'Social Skills', 'Environmental Awareness'],
    highlights: ['Activity-based learning', 'Dedicated play areas', 'Storytelling sessions', 'Phonics program'],
  },
  {
    id: 'primary',
    icon: '📗',
    title: 'Primary (Class I–III)',
    subtitle: 'Age 6–8 Years',
    color: 'blue',
    desc: 'The primary years build academic confidence through an engaging CBSE curriculum. Students develop reading, writing and mathematical fluency alongside growing curiosity about the world around them.',
    subjects: ['English Language', 'Hindi', 'Mathematics', 'Environmental Studies', 'General Knowledge', 'Arts & Craft'],
    highlights: ['Interactive digital boards', 'Reading programmes', 'Project-based learning', 'Activity worksheets'],
  },
  {
    id: 'middle',
    icon: '📘',
    title: 'Middle (Class IV–V)',
    subtitle: 'Age 9–10 Years',
    color: 'red',
    desc: 'Middle school introduces students to deeper subject exploration. Science experiments, historical thinking and mathematical problem-solving sharpen analytical skills and prepare for upper grades.',
    subjects: ['English', 'Hindi', 'Mathematics', 'Science', 'Social Studies', 'Computer Science'],
    highlights: ['Science lab sessions', 'Map work & projects', 'Debate & public speaking', 'Coding fundamentals'],
  },
  {
    id: 'upper',
    icon: '📙',
    title: 'Upper Middle (Class VI–VIII)',
    subtitle: 'Age 11–13 Years',
    color: 'gold',
    desc: 'The upper middle school follows the full CBSE curriculum with specialised subject teachers, dedicated labs and an emphasis on critical thinking, research skills and competitive preparation.',
    subjects: ['English', 'Hindi / Sanskrit', 'Mathematics', 'Science', 'Social Science', 'Computer Applications'],
    highlights: ['Specialised teachers per subject', 'Physics, Chemistry & Biology labs', 'Math Olympiad prep', 'Science exhibitions'],
  },
]

const facilities = [
  { icon: '💻', title: 'Smart Classrooms', desc: '25 smart classrooms with interactive digital boards and e-learning tools.' },
  { icon: '🔬', title: 'Science Labs', desc: 'Separate Physics, Chemistry and Biology labs for hands-on experiments.' },
  { icon: '📚', title: 'Library', desc: '8,000+ books, digital resources and a dedicated reading room.' },
  { icon: '🎨', title: 'Art Studio', desc: 'A dedicated space for visual arts, pottery and creative expression.' },
  { icon: '🎵', title: 'Music Room', desc: 'Equipped with instruments for keyboard, guitar, tabla and vocal training.' },
  { icon: '⚽', title: 'Sports Complex', desc: 'Basketball court, football ground, badminton courts and a 200m track.' },
  { icon: '🏊', title: 'Swimming Pool', desc: 'Temperature-controlled pool with certified swimming coaches.' },
  { icon: '🖥️', title: 'Computer Lab', desc: '60-seat lab with latest hardware, broadband internet and coding tools.' },
]

export default function Academics() {
  const [active, setActive] = useState('nursery')
  const prog = programs.find(p => p.id === active)

  return (
    <div className="academics-page">
      <div className="page-hero">
        <div className="container">
          <h1>Academics at Aarambh</h1>
          <p>CBSE-aligned excellence from Nursery to Class 8</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Academics</span>
          </div>
        </div>
      </div>

      {/* PROGRAM SELECTOR */}
      <section className="programs-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Programs</span>
            <h2 className="section-title">Choose a <span>Program</span></h2>
            <p className="section-subtitle">Click on any program to explore the curriculum and details</p>
          </div>

          <div className="prog-tabs">
            {programs.map(p => (
              <button
                key={p.id}
                className={`prog-tab${active === p.id ? ' active' : ''} ${p.color}`}
                onClick={() => setActive(p.id)}
              >
                <span className="ptab-icon">{p.icon}</span>
                <span className="ptab-title">{p.title}</span>
                <span className="ptab-sub">{p.subtitle}</span>
              </button>
            ))}
          </div>

          <div className="prog-detail">
            <div className="prog-detail-left">
              <div className={`prog-icon-big ${prog.color}`}>{prog.icon}</div>
              <h2>{prog.title}</h2>
              <span className="prog-subtitle-badge">{prog.subtitle}</span>
              <p className="prog-desc">{prog.desc}</p>
              <Link to="/admissions" className="btn btn-primary">Apply for This Program</Link>
            </div>
            <div className="prog-detail-right">
              <div className="prog-subjects">
                <h4>Subjects Offered</h4>
                <div className="subjects-grid">
                  {prog.subjects.map(s => (
                    <div className="subject-pill" key={s}>
                      <span className="subj-dot" />
                      {s}
                    </div>
                  ))}
                </div>
              </div>
              <div className="prog-highlights">
                <h4>Program Highlights</h4>
                {prog.highlights.map(h => (
                  <div className="highlight-item" key={h}>
                    <span className="highlight-check">✓</span> {h}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="facilities-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag red">Infrastructure</span>
            <h2 className="section-title">World-Class <span>Facilities</span></h2>
            <p className="section-subtitle">Every resource your child needs for holistic development</p>
          </div>
          <div className="facilities-grid">
            {facilities.map(f => (
              <div className="facility-card" key={f.title}>
                <div className="facility-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="approach-section">
        <div className="container">
          <div className="approach-grid">
            <div className="approach-text">
              <span className="section-tag">Our Pedagogy</span>
              <h2 className="section-title">How We <span>Teach</span></h2>
              <p>At Aarambh, we believe learning is most effective when it is engaging, relevant and child-centred. Our teachers are trained in modern pedagogical approaches that go beyond rote memorisation.</p>
              <div className="approach-points">
                {[
                  ['🧠', 'Enquiry-Based Learning', 'Students ask questions and explore answers through research and experiments.'],
                  ['🤝', 'Collaborative Projects', 'Team-based tasks build communication, leadership and cooperation skills.'],
                  ['📊', 'Continuous Assessment', 'Regular formative assessments track progress without exam pressure.'],
                  ['🎮', 'Gamified Learning', 'Educational games and activities make learning fun and memorable.'],
                ].map(([icon, title, desc]) => (
                  <div className="approach-point" key={title}>
                    <div className="ap-icon">{icon}</div>
                    <div>
                      <strong>{title}</strong>
                      <p>{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="approach-visual">
              <div className="approach-big-card">
                <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>🏆</div>
                <h3>98% Academic Success Rate</h3>
                <p>Consistent results across all grades year after year</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
