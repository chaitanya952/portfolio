import { experience } from '../data/experience'
import { ScrollReveal } from './ScrollReveal'

export function ExperienceSection() {
  return (
    <section className="exp-section" id="experience">
      <div className="exp-header">
        <ScrollReveal>
          <h2>Experience.</h2>
        </ScrollReveal>
      </div>
      <div className="exp-list">
        {experience.map((item, index) => (
          <ScrollReveal className="exp-row" delay={index * 100} key={item.role}>
            <div className="exp-period">{item.period}</div>
            <div className="exp-body">
              <h3>{item.role}</h3>
              <p>{item.emphasis}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
