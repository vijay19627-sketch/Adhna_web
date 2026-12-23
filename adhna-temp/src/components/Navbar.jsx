import { useState } from 'react';
import './Navbar.css';

const navItems = [
  { label: 'Who We Are', href: '/who-we-are' },
  { label: 'What We Do', href: '/what-we-do' },
  {
    label: 'Our Solutions',
    items: [
      { label: 'Aerospace & Drones', href: '/our-solutions#aerospace' },
      { label: 'Agri-Tech & Robotics', href: '/our-solutions#agritech' },
      { label: 'HR Solutions', href: '/our-solutions#hr-solutions' },
    ],
  },
  {
    label: 'Learning',
    items: [
      { label: 'Hackathons', href: '/learning#hackathons' },
      { label: 'Campus', href: '/learning#campus' },
    ],
  },
  { label: 'Projects', href: '/projects' },
  { label: 'Careers', href: '/careers' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const closeMenu = () => {
    setMenuOpen(false);
    setOpenDropdown(null);
  };

  return (
    <header className="site-nav">
      <div className="site-nav__inner">
        <a className="site-nav__brand" href="/" aria-label="ADHNA home" onClick={closeMenu}>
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
            if (event.key === 'Escape') {
              setOpenDropdown(null);
              setMenuOpen(false);
            }
          }}
        >
          <ul className="site-nav__links">
            {navItems.map(({ label, href, items }) => (
              <li className={items ? 'site-nav__item site-nav__item--dropdown' : 'site-nav__item'} key={label}>
                {items ? (
                  <>
                    <button
                      className="site-nav__dropdown-toggle"
                      type="button"
                      aria-expanded={openDropdown === label}
                      aria-controls={`nav-dropdown-${label.toLowerCase().replaceAll(' ', '-')}`}
                      onClick={() => setOpenDropdown((open) => open === label ? null : label)}
                    >
                      {label}<span className="site-nav__chevron" aria-hidden="true" />
                    </button>
                    <ul className={`site-nav__dropdown${openDropdown === label ? ' is-open' : ''}`} id={`nav-dropdown-${label.toLowerCase().replaceAll(' ', '-')}`}>
                      {items.map((item) => (
                        <li key={item.label}>
                          <a href={item.href} onClick={closeMenu}>{item.label}</a>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a href={href} onClick={closeMenu}>{label}</a>
                )}
              </li>
            ))}
          </ul>
          <a className="site-nav__cta" href="/contact" onClick={closeMenu}>Contact Us</a>
        </nav>
      </div>
    </header>
  );
}
