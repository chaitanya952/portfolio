import { navItems } from '../data/socialLinks'

export function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top">
        CK_DEV
      </a>
      <nav className="site-nav" aria-label="Primary">
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.id === 'experience' ? 'Work' : item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
