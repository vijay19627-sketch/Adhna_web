
import { useEffect } from 'react';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SiteSections from "./components/SiteSections";
import LogoIntro from "./components/LogoIntro";

function App() {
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
      <Hero />
      <SiteSections />
      <LogoIntro />
    </>
  );
}

export default App;
