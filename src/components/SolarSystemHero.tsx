import { ScrollReveal } from './ScrollReveal'
import { skills } from '../data/skills'

const orbitLayout = [
  { className: 'orbit orbit-one', skillIndexes: [0, 1, 2] },
  { className: 'orbit orbit-two', skillIndexes: [3, 4, 5, 6] },
  { className: 'orbit orbit-three', skillIndexes: [7, 8, 9, 10] },
]

export function SolarSystemHero() {
  return (
    <ScrollReveal className="solar-system-wrap" delay={120}>
      <div className="solar-system" aria-hidden="true">
      <div className="solar-core">
        <span className="solar-core-label">Chaitanya K</span>
        <strong>Full Stack Developer</strong>
      </div>

      {orbitLayout.map((orbit) => (
        <div className={orbit.className} key={orbit.className}>
          {orbit.skillIndexes.map((skillIndex, index) => {
            const skill = skills[skillIndex]

            return (
              <div
                className={`planet-wrap planet-slot-${index + 1}`}
                key={skill.name}
              >
                <div className="tech-planet">
                  <span>{skill.name}</span>
                </div>
              </div>
            )
          })}
        </div>
      ))}
      </div>
    </ScrollReveal>
  )
}
