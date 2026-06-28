import { ScrollReveal } from './ScrollReveal'

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="hero-label">
        <span>
          <span className="dot" />
          Available for work
        </span>
        <span>Hyderabad, IN</span>
      </div>

      <div className="hero-counter">001 - PORTFOLIO</div>

      <div className="hero-headline">
        {['Simple', 'products,', 'strong', 'engineering.'].map((line, index) => (
          <ScrollReveal className="hero-line" delay={index * 80} key={line}>
            <span className={`hero-line-inner${line === 'strong' ? ' out' : ''}`}>
              {line}
            </span>
          </ScrollReveal>
        ))}
      </div>

      <div className="hero-sub">
        <p className="hero-desc">
          Full stack developer working across web, backend, mobile, cloud, and IoT.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View projects
          </a>
          <a className="button button-secondary" href="#contact">
            Get in touch
          </a>
        </div>
      </div>

      <div className="hero-scroll-hint">Scroll</div>
    </section>
  )
}
