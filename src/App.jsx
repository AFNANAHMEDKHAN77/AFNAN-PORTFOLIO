import { useCallback, useEffect, useRef, useState } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Contact } from '@/components/sections/Contact'
import { StatusToast } from '@/components/common/StatusToast'
import { useTheme } from '@/hooks/useTheme'

function App() {
  const { theme, toggleTheme } = useTheme()
  const [activeSection, setActiveSection] = useState('home')
  const [toastMessage, setToastMessage] = useState('')
  const timerRef = useRef(null)

  const showToast = useCallback((message) => {
    setToastMessage(message)
    if (timerRef.current) {
      window.clearTimeout(timerRef.current)
    }
    timerRef.current = window.setTimeout(() => {
      setToastMessage('')
    }, 3600)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.35, 0.6],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavigate = useCallback(
    (item) => {
      if (!item) return

      if (item.id === 'home') {
        setActiveSection('home')
        window.scrollTo({ top: 0, behavior: 'smooth' })
        window.history.replaceState(null, '', '#home')
        return
      }

      const target = document.getElementById(item.id)
      if (target) {
        setActiveSection(item.id)
        target.scrollIntoView({ behavior: 'smooth' })
        window.history.replaceState(null, '', item.href)
      } else {
        window.history.replaceState(null, '', item.href)
        showToast(`${item.label} section is next — Home, About, Skills & Projects are built so far.`)
      }
    },
    [showToast],
  )

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onPlaceholderClick={showToast}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero
          onNavigate={handleNavigate}
          onPlaceholderClick={showToast}
          theme={theme}
        />
        <About />
        <Skills />
        <Projects />
        <Contact onNotify={showToast} />
      </main>

      <Footer />

      <StatusToast
        message={toastMessage}
        onDismiss={() => setToastMessage('')}
      />
    </div>
  )
}

export default App
