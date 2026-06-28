import { ScrollReveal } from './ScrollReveal'

const capabilityHighlights = [
  {
    title: 'Frontend',
    description:
      'React and TypeScript interfaces with strong hierarchy, motion, and maintainable component structure.',
  },
  {
    title: 'Backend',
    description:
      'Java, Spring Boot, and Python services shaped around practical product requirements and operational clarity.',
  },
  {
    title: 'Mobile',
    description:
      'Cross-platform and native mobile capability when products need reach beyond the browser.',
  },
  {
    title: 'IoT and Deployments',
    description:
      'Connected device workflows, cloud infrastructure, and deployment decisions that keep systems usable in the real world.',
  },
]

export function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-left">
        <div className="section-tag">002 - About</div>
        <div className="section-num">02</div>
      </div>
      <div className="about-right">
        <ScrollReveal className="about-big-text">
          <p>
            I&apos;m <strong>Chaitanya K</strong>, a product-focused developer who
            works across the full stack and cares about the details at every
            layer.
            <br />
            <br />
            I like interfaces that feel <strong>clear and effortless</strong>,
            systems that scale without accumulating noise, and codebases that
            stay easy to work in as products grow.
          </p>
        </ScrollReveal>
        <div className="about-caps">
          {capabilityHighlights.map((item, index) => (
            <ScrollReveal className="cap-item" delay={index * 60} key={item.title}>
              <span className="cap-title">{item.title}</span>
              <span className="cap-desc">{item.description}</span>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
