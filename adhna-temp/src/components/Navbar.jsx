import { useState } from 'react';
import './Navbar.css';

const navItems = [
  { label: 'Who We Are', href: '/who-we-are' },
  { label: 'What We Do', href: '/what-we-do' },
  { label: 'Our Solutions', href: '/our-solutions' },
  { label: 'Learning', href: '/learning' },
  { label: 'Projects', href: '/projects' },
  { label: 'Careers', href: '/careers' },
];

export default function Navbar({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => {
    setMenuOpen(false);
  };
  const handleNavigation = (event, href) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const nextUrl = new URL(href, window.location.href);
    if (nextUrl.origin !== window.location.origin) return;
    event.preventDefault();
    closeMenu();
    onNavigate(`${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
  };

  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <a className="site-nav__brand" href="/" aria-label="ADHNA home" onClick={(event) => handleNavigation(event, '/')}>
          <img src="/adhna-logo.png" alt="" />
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

        <nav
          className={`site-nav__menu${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
          onKeyDown={(event) => {
            if (event.key === 'Escape') setMenuOpen(false);
          }}
        >
          <ul className="site-nav__links">
            {navItems.map(({ label, href }) => (
              <li className="site-nav__item" key={label}>
                <a href={href} onClick={(event) => handleNavigation(event, href)}>{label}</a>
              </li>
            ))}
          </ul>
          <a className="site-nav__cta" href="/contact" onClick={(event) => handleNavigation(event, '/contact')}>Contact Us</a>
        </nav>
      </div>
    </header>
  );
}
