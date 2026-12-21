import { useState } from 'react';
import './Navbar.css';

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="adhna-navbar">
      <div className="adhna-navbar__inner">
        <a className="adhna-navbar__brand" href="#home" aria-label="ADHNA home" onClick={closeMenu}>
          <img src="/images/adhna-logo.png" alt="ADHNA" />
        </a>

        <button
          className={`adhna-navbar__toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="adhna-primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className={`adhna-navbar__navigation${menuOpen ? ' is-open' : ''}`}
          id="adhna-primary-navigation"
          aria-label="Primary navigation"
        >
          <ul className="adhna-navbar__links">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a href={href} onClick={closeMenu}>{label}</a>
              </li>
            ))}
          </ul>
          <a className="adhna-navbar__cta" href="#contact" onClick={closeMenu}>
            Contact Us <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
