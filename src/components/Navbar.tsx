import { useState, type ComponentPropsWithoutRef } from 'react'
import { Link, useLocation } from 'react-router'
import Icon from './Icon'
import { sectionLinks } from '../data/navigation'
import { profile } from '../data/profile'

type SectionLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & {
  hash: string
}

function SectionLink({ hash, ...props }: SectionLinkProps) {
  const onHome = useLocation().pathname === '/'
  return onHome ? <a href={hash} {...props} /> : <Link to={`/${hash}`} {...props} />
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="navbar container" aria-label="Main">
      <SectionLink hash="#about" className="brand" onClick={closeMenu}>
        {profile.nickname}
      </SectionLink>

      <ul id="site-menu" className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {sectionLinks.map((link) => (
          <li key={link.href}>
            <SectionLink hash={link.href} onClick={closeMenu}>
              {link.label}
            </SectionLink>
          </li>
        ))}
      </ul>

      <button
        type="button"
        className="nav-toggle"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-controls="site-menu"
        aria-expanded={menuOpen}
      >
        <Icon name={menuOpen ? 'close' : 'menu'} size={24} strokeWidth={1.5} />
      </button>
    </nav>
  )
}
