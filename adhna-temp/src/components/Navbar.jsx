import { useState } from 'react';
import './Navbar.css';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'IT Solutions', href: '#services' },
  { label: 'Aerospace & Drones', href: '#aerospace' },
  { label: 'Agri-Tech & Robotics', href: '#agritech' },
  { label: 'HR Solutions', href: '#hr-solutions' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'Campus', href: '#campus' },
  { label: 'Projects', href: '#projects' },
  { label: 'Careers', href: '#careers' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <a className="site-nav__brand" href="#home" aria-label="ADHNA home" onClick={closeMenu}>
          <img src="/adhna-logo.webp" alt="" />
          <span>ADHNA<small>GROUP PVT LTD</small></span>
        </a>

        <button
          className={`site-nav__toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span /><span />
        </button>

        <nav className={`site-nav__menu${menuOpen ? ' is-open' : ''}`} id="primary-navigation" aria-label="Primary navigation">
          <ul className="site-nav__links">
            {navItems.map(({ label, href }) => (
              <li key={label}><a href={href} onClick={closeMenu}>{label}</a></li>
            ))}
          </ul>
          <a className="site-nav__cta" href="#contact" onClick={closeMenu}>Contact Us</a>
        </nav>
      </div>
    </header>
  );
}
