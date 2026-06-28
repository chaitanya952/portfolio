import { socialLinks } from '../data/socialLinks'
import { ScrollReveal } from './ScrollReveal'

export function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-top">
        <ScrollReveal className="contact-tag">006 - Contact</ScrollReveal>
        <div className="contact-h">
          {["Let's", 'build', 'something.'].map((line, index) => (
            <ScrollReveal delay={index * 60} key={line}>
              <span>{line}</span>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <ScrollReveal className="contact-grid" delay={160}>
        {socialLinks.map((link) => (
          <div className="contact-item" key={link.label}>
            <div className="contact-item-label">{link.label}</div>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label === 'Email'
                ? 'bunnychaitanya839@gmail.com'
                : link.label === 'GitHub'
                  ? 'github.com/chaitanya952'
                  : 'in/chaitanyak'}
              <span className="ext">↗</span>
            </a>
          </div>
        ))}
      </ScrollReveal>

      <footer className="site-footer">
        <span>Chaitanya K - Full Stack Developer</span>
        <span>© 2025</span>
      </footer>
    </section>
  )
}
