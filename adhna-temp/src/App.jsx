
import { useCallback, useEffect, useState } from 'react';
import Navbar from "./components/Navbar";
import CorporateHome from "./components/CorporateHome";
import SiteChrome from "./components/SiteChrome";
import SiteSections from "./components/SiteSections";
import LogoIntro from "./components/LogoIntro";
import AboutPage from "./components/AboutPage";
import WhatWeDoPage from "./components/WhatWeDoPage";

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
  const [currentLocation, setCurrentLocation] = useState(() => ({
    href: `${window.location.pathname}${window.location.search}${window.location.hash}`,
    key: 0,
  }));
  const currentPath = currentLocation.href.split(/[?#]/, 1)[0].replace(/\/+$/, '') || '/';
  const isHome = currentPath === '/' || currentPath === '/index.html' || !pageRoutes[currentPath];

  const navigate = useCallback((href) => {
    const nextUrl = new URL(href, window.location.href);
    if (nextUrl.origin !== window.location.origin) return;

    const nextHref = `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`;
    if (nextHref !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.pushState({}, '', nextHref);
    }
    setCurrentLocation((previous) => ({ href: nextHref, key: previous.key + 1 }));
  }, []);

  useEffect(() => {
    const handlePopState = () => setCurrentLocation((previous) => ({
      href: `${window.location.pathname}${window.location.search}${window.location.hash}`,
      key: previous.key + 1,
    }));
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleInternalNavigation = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest?.('a[href]');
      if (!anchor || anchor.hasAttribute('download') || (anchor.target && anchor.target !== '_self')) return;
      const nextUrl = new URL(anchor.href, window.location.href);
      if (nextUrl.origin !== window.location.origin) return;
      event.preventDefault();
      navigate(`${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
    };

    document.addEventListener('click', handleInternalNavigation);
    return () => document.removeEventListener('click', handleInternalNavigation);
  }, [navigate]);

  useEffect(() => {
    const hash = new URL(currentLocation.href, window.location.origin).hash;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return undefined;
    }
    const targetId = decodeURIComponent(hash.slice(1));
    const frameId = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [currentLocation]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;

    const revealElements = document.querySelectorAll(
      'main > section, .solution-card, .about__visual, .about__copy, .domain-card, .community-card, .project-card, .careers__inner, .contact-form, .site-footer__inner, .company-value, .company-faq__item, .company-philosophy__copy, .company-vision__content, .company-values__intro, .company-commitment__copy, .company-faq__intro, .company-close > *, .company-hero__scroll, .company-philosophy__copy > p:not(.company-eyebrow), .company-vision__content > p:not(.company-eyebrow), .company-commitment__copy > p:not(.company-eyebrow), .company-values__intro > p:last-child, .company-faq__intro > p:last-child'
    );

    revealElements.forEach((element, index) => {
      element.setAttribute('data-reveal', '');
      if (element.matches('.solution-card, .domain-card, .community-card, .project-card, .company-value, .company-faq__item, .company-close > *')) {
        const siblingIndex = Array.from(element.parentElement.children).indexOf(element);
        element.style.setProperty('--reveal-delay', `${Math.min(siblingIndex, 5) * 75}ms`);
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
  }, [currentLocation]);

  return (
    <>
      <Navbar onNavigate={navigate} />
      {isHome ? <CorporateHome /> : currentPath === '/who-we-are' ? <AboutPage /> : currentPath === '/what-we-do' ? <WhatWeDoPage /> : <SiteSections page={pageRoutes[currentPath]} />}
      {(isHome || currentPath === '/who-we-are' || currentPath === '/what-we-do') && <SiteChrome />}
      <LogoIntro />
    </>
  );
}

export default App;
