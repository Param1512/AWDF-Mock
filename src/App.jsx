import { useEffect, useState } from 'react'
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

export default function App() {
  const [activeSection, setActiveSection] = useState(getActiveSection)

  useEffect(() => {
    function updateActiveSection() {
      setActiveSection(getActiveSection())
    }

    window.addEventListener('hashchange', updateActiveSection)
    return () => window.removeEventListener('hashchange', updateActiveSection)
  }, [])

  return (
    <div className="portfolio" style={{ '--theme-color': themeColor }}>
      <Header name={name} themeColor={themeColor} />
      <NavBar sections={sections} activeSection={activeSection} />
      <main>
        <About />
        <Skills skillList={skillList} />
      </main>
      <Footer />
    </div>
  )
}
