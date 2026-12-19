import { useEffect, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { AboutSection } from './components/AboutSection'
import { ContactSection } from './components/ContactSection'
import { CustomCursor } from './components/CustomCursor'
import { FeaturedSection } from './components/FeaturedSection'
import { HeroSection } from './components/HeroSection'
import { JournalSection } from './components/JournalSection'
import { ProjectsSection } from './components/ProjectsSection'
import { Sidebar } from './components/Sidebar'
import { NAV_ITEMS } from './data/portfolioData'
import { BlogDetailPage } from './pages/BlogDetailPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'

function HomePage({
  onNavigate,
}: {
  onNavigate: (sectionId: string) => void
}) {
  const { hash } = useLocation()

  useEffect(() => {
    if (!hash) return
    const targetId = hash.replace('#', '')
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [hash])

  return (
    <>
      <HeroSection
        onViewWork={() => onNavigate('projects')}
        onScrollDown={() => onNavigate('about')}
      />
      <AboutSection />
      <ProjectsSection />
      <FeaturedSection />
      <JournalSection />
      <ContactSection />
    </>
  )
}

function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const [scrollSection, setScrollSection] = useState<string>('home')

  const isProjectRoute = location.pathname.startsWith('/projects/')
  const isBlogRoute = location.pathname.startsWith('/blog/')
  const activeSection = isProjectRoute
    ? 'projects'
    : isBlogRoute
      ? 'blog'
      : scrollSection

  const handleNavigate = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`)
      return
    }

    setScrollSection(sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  useEffect(() => {
    if (location.pathname !== '/') return

    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setScrollSection(entry.target.id)
          }
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0,
      },
    )

    for (const section of sections) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [location.pathname])

  return (
    <div className="min-h-screen bg-[#080808] font-sans text-neutral-100">
      <CustomCursor />
      <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="md:pl-24 lg:pl-28">
        <Routes>
          <Route path="/" element={<HomePage onNavigate={handleNavigate} />} />
          <Route path="/projects/:projectId" element={<ProjectDetailPage />} />
          <Route path="/blog/:articleId" element={<BlogDetailPage />} />
          <Route path="*" element={<HomePage onNavigate={handleNavigate} />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
