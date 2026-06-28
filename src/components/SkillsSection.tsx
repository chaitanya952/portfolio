import { skills } from '../data/skills'
import { ScrollReveal } from './ScrollReveal'

export function SkillsSection() {
  const skillNames = skills.map((skill) => skill.name)
  const loopedSkills = [...skillNames, ...skillNames]

  return (
    <section className="skills-section" id="skills">
      <div className="skills-header">
        <ScrollReveal>
          <h2>Core stack.</h2>
        </ScrollReveal>
        <ScrollReveal delay={80}>
          <span className="skills-note">Focused tools I use to ship.</span>
        </ScrollReveal>
      </div>
      <div className="marquee-outer">
        <div className="marquee-track">
          {loopedSkills.map((name, index) => (
            <span className="skill-item" key={`${name}-${index}`}>
              <span className="skill-sep" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
