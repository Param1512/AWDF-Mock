import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import NavBar from './components/NavBar.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Footer from './components/Footer.jsx'

const sections = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
]

const skillList = ['HTML', 'CSS', 'JavaScript', 'React']
const name = import.meta.env.VITE_PORTFOLIO_NAME || 'Campus Portfolio'
const themeColor = import.meta.env.VITE_THEME_COLOR || '#2457a6'

function getActiveSection() {
  const sectionId = window.location.hash.slice(1)
  return sections.find((section) => section.id === sectionId)?.id || sections[0].id
}

function Home() {
  const [activeSection, setActiveSection] = useState(getActiveSection)
  const [showSkills, setShowSkills] = useState(true)

  useEffect(() => {
    function updateActiveSection() {
      setActiveSection(getActiveSection())
    }

    window.addEventListener('hashchange', updateActiveSection)
    return () => window.removeEventListener('hashchange', updateActiveSection)
  }, [])

  return (
    <>
      <NavBar sections={showSkills ? sections : sections.slice(0, 1)} activeSection={showSkills ? activeSection : 'about'} />
      <About />
      <button type="button" aria-expanded={showSkills} aria-controls="skills-panel" onClick={() => setShowSkills((visible) => !visible)}>
        {showSkills ? 'Hide skills' : 'Show skills'}
      </button>
      <div id="skills-panel" hidden={!showSkills}>
        <Skills skillList={skillList} />
      </div>
    </>
  )
}

function Projects() {
  return (
    <section>
      <h2>Projects</h2>
      <ul>
        <li>Campus Portfolio</li>
      </ul>
    </section>
  )
}

function Contact() {
  const [message, setMessage] = useState('')

  return (
    <section>
      <h2>Contact</h2>
      <label htmlFor="contact-message">Message</label>
      <textarea id="contact-message" value={message} onChange={(event) => setMessage(event.target.value)} aria-describedby="character-count" />
      <p id="character-count">{message.length} {message.length === 1 ? 'character' : 'characters'}</p>
      <p className="message-preview"><strong>Preview</strong><br />{message}</p>
    </section>
  )
}

function NotFound() {
  return (
    <section>
      <h2>404 · Page not found</h2>
      <Link to="/">Back to Home</Link>
    </section>
  )
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className={darkMode ? 'app theme-dark' : 'app theme-light'} style={{ '--theme-color': themeColor }}>
      <div className="portfolio">
        <Header name={name} themeColor={darkMode ? '#a9caff' : themeColor} />
        <button type="button" aria-pressed={darkMode} onClick={() => setDarkMode((enabled) => !enabled)}>
          Dark mode
        </button>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/projects" end>Projects</NavLink>
          <NavLink to="/contact" end>Contact</NavLink>
        </nav>
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  )
}
