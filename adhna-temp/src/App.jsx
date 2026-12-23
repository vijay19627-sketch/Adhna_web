
import { useEffect } from 'react';
import Navbar from "./components/Navbar";
import CorporateHome from "./components/CorporateHome";
import SiteChrome from "./components/SiteChrome";
import SiteSections from "./components/SiteSections";
import LogoIntro from "./components/LogoIntro";

const pageRoutes = {
  '/who-we-are': 'about',
  '/what-we-do': 'what-we-do',
  '/our-solutions': 'our-solutions',
  '/learning': 'learning',
  '/projects': 'projects',
  '/careers': 'careers',
  '/contact': 'contact',
};

function App() {
  const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const isHome = currentPath === '/' || currentPath === '/index.html' || !pageRoutes[currentPath];

  useEffect(() => {
    if (!window.location.hash) return undefined;
    const targetId = decodeURIComponent(window.location.hash.slice(1));
    const frameId = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [currentPath]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;

    const revealElements = document.querySelectorAll(
      'main > section, .solution-card, .about__visual, .about__copy, .domain-card, .community-card, .project-card, .careers__inner, .contact-form, .site-footer__inner'
    );

    revealElements.forEach((element, index) => {
      element.setAttribute('data-reveal', '');
      if (element.matches('.solution-card, .domain-card, .community-card, .project-card')) {
        element.style.setProperty('--reveal-delay', `${(index % 3) * 60}ms`);
      }
    });

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-revealed', '');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

    revealElements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      {isHome ? <CorporateHome /> : <SiteSections page={pageRoutes[currentPath]} />}
      {isHome && <SiteChrome />}
      <LogoIntro />
    </>
  );
}

export default App;
