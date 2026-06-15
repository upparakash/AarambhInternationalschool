import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Gallery.css'

const categories = ['All', 'Classrooms', 'Events', 'Sports', 'Arts', 'Science', 'Celebrations']

const items = [
  { cat: 'Classrooms', icon: '🏫', bg: 'linear-gradient(135deg,#003087,#1a4fa0)', label: 'Smart Classroom' },
  { cat: 'Events', icon: '🎤', bg: 'linear-gradient(135deg,#CC0000,#e63030)', label: 'Annual Day 2024' },
  { cat: 'Sports', icon: '⚽', bg: 'linear-gradient(135deg,#1a7a3a,#2ecc71)', label: 'Sports Day' },
  { cat: 'Arts', icon: '🎨', bg: 'linear-gradient(135deg,#7a0080,#b03aef)', label: 'Art Exhibition' },
  { cat: 'Science', icon: '🔬', bg: 'linear-gradient(135deg,#004d80,#007acc)', label: 'Science Fair' },
  { cat: 'Celebrations', icon: '🎃', bg: 'linear-gradient(135deg,#804000,#cc6600)', label: 'Halloween Fun' },
  { cat: 'Classrooms', icon: '📚', bg: 'linear-gradient(135deg,#003087,#0050c8)', label: 'Library Reading' },
  { cat: 'Events', icon: '🏆', bg: 'linear-gradient(135deg,#6b4c00,#f0a500)', label: 'Prize Distribution' },
  { cat: 'Sports', icon: '🏸', bg: 'linear-gradient(135deg,#3a003a,#8800aa)', label: 'Badminton Tournament' },
  { cat: 'Arts', icon: '🎵', bg: 'linear-gradient(135deg,#CC0000,#003087)', label: 'Music Performance' },
  { cat: 'Science', icon: '🚀', bg: 'linear-gradient(135deg,#001f5b,#004d99)', label: 'Robotics Club' },
  { cat: 'Celebrations', icon: '🪔', bg: 'linear-gradient(135deg,#7a3300,#e87000)', label: 'Diwali Celebration' },
  { cat: 'Events', icon: '🌳', bg: 'linear-gradient(135deg,#1a5200,#2dcc3a)', label: 'Green Day' },
  { cat: 'Sports', icon: '🏊', bg: 'linear-gradient(135deg,#003366,#0070cc)', label: 'Swimming Meet' },
  { cat: 'Celebrations', icon: '🎄', bg: 'linear-gradient(135deg,#003300,#CC0000)', label: 'Christmas Show' },
  { cat: 'Arts', icon: '🖼️', bg: 'linear-gradient(135deg,#4a0000,#cc0040)', label: 'Craft Workshop' },
]

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = filter === 'All' ? items : items.filter(i => i.cat === filter)

  return (
    <div className="gallery-page">
      <div className="page-hero">
        <div className="container">
          <h1>School Gallery</h1>
          <p>A glimpse into the vibrant life at Aarambh International School</p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span>Gallery</span>
          </div>
        </div>
      </div>

      <section className="gallery-section">
        <div className="container">
          {/* FILTERS */}
          <div className="gallery-filters">
            {categories.map(c => (
              <button
                key={c}
                className={`gfilter-btn${filter === c ? ' active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* GRID */}
          <div className="gallery-grid">
            {filtered.map((item, i) => (
              <div
                className="gallery-item"
                key={i}
                style={{ background: item.bg }}
                onClick={() => setSelected(item)}
              >
                <div className="gallery-item-icon">{item.icon}</div>
                <div className="gallery-item-overlay">
                  <span>{item.label}</span>
                  <span className="gcat-badge">{item.cat}</span>
                </div>
              </div>
            ))}
          </div>

          <p className="gallery-note">📸 Real photographs will be added as the school provides them. These are placeholder previews showing the gallery categories.</p>
        </div>
      </section>

      {/* LIGHTBOX */}
      {selected && (
        <div className="lightbox" onClick={() => setSelected(null)}>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelected(null)}>✕</button>
            <div className="lightbox-img" style={{ background: selected.bg }}>
              <span>{selected.icon}</span>
            </div>
            <div className="lightbox-info">
              <h3>{selected.label}</h3>
              <span>{selected.cat}</span>
            </div>
          </div>
        </div>
      )}

      {/* EVENTS HIGHLIGHTS */}
      <section className="events-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">School Life</span>
            <h2 className="section-title">Annual <span>Events & Activities</span></h2>
            <p className="section-subtitle">A full calendar of events to engage, celebrate and inspire</p>
          </div>
          <div className="events-grid">
            {[
              { icon: '🎓', month: 'Apr', title: 'School Opening & Orientation', desc: 'New academic year begins with orientation for students and parents.' },
              { icon: '🏃', month: 'Aug', title: 'Independence Day Parade', desc: 'Grand celebration with cultural programmes and flag hoisting.' },
              { icon: '🔬', month: 'Sep', title: 'Science Exhibition', desc: 'Students showcase innovative science projects and experiments.' },
              { icon: '🎭', month: 'Nov', title: 'Annual Day', desc: 'A spectacular evening of performances, awards and recognition.' },
              { icon: '⚽', month: 'Jan', title: 'Sports Day', desc: 'Track and field events, team sports and athletic competitions.' },
              { icon: '🌸', month: 'Mar', title: 'Farewell & Prize Day', desc: 'Celebrating the year\'s achievements and bidding farewell to Class 8.' },
            ].map(ev => (
              <div className="event-card" key={ev.title}>
                <div className="event-month">{ev.month}</div>
                <div className="event-body">
                  <div className="event-icon">{ev.icon}</div>
                  <h3>{ev.title}</h3>
                  <p>{ev.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
