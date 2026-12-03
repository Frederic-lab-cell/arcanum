import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'
import AdminPanel from './components/AdminPanel'

function App() {
  const [adminOpen, setAdminOpen] = useState(window.location.hash === '#admin')

  useEffect(() => {
    const onHashChange = () => setAdminOpen(window.location.hash === '#admin')
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
      {/* Admin disponible uniquement en local (npm run dev) */}
      {import.meta.env.DEV && adminOpen && <AdminPanel />}
    </>
  )
}

export default App