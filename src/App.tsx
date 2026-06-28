import './App.css'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { ContactSection } from './components/ContactSection'
import { AmbientBackground } from './components/AmbientBackground'
import { CustomCursor } from './components/CustomCursor'

function App() {
  return (
    <div className="portfolio-shell">
      <CustomCursor />
      <AmbientBackground />
      <Header />
      <main className="portfolio-main">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
    </div>
  )
}

export default App
