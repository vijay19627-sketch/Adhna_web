import { useEffect, useState } from 'react';
import './WhatWeDoPage.css';

const services = [
  {
    title: 'AI Solutions & Business Automation',
    description: 'We develop digital solutions that help businesses work smarter, faster and more efficiently using modern technologies and AI.',
    image: '/assets/it-ai-automation.jpg',
    alt: 'A close view of an illuminated electronic circuit board',
  },
  {
    title: 'Custom Software Development',
    description: 'From AI-driven automation to custom web applications and business management systems, we design and build software around how your organisation actually works.',
    image: '/assets/it-custom-software.jpg',
    alt: 'A laptop with a code editor open in a software development workspace',
  },
  {
    title: 'Website & Web Application Development',
    description: 'Our IT services are aimed at businesses and organisations that want to work more efficiently using software, automation and AI — from a single website or portal to a workflow or management system built around their processes.',
    image: '/assets/it-web-applications.jpg',
    alt: 'Hands working with a laptop in a web development workspace',
  },
  {
    title: 'Business Process Automation',
    description: 'From AI-driven automation to custom web applications and business management systems, we design and build software around how your organisation actually works.',
    image: '/assets/it-process-automation.jpg',
    alt: 'An engineer reviewing technical drawings at a workbench',
  },
  {
    title: 'Digital Transformation Solutions',
    description: 'We develop digital solutions that help businesses work smarter, faster and more efficiently using modern technologies and AI.',
    image: '/assets/it-digital-transformation.jpg',
    alt: 'A collaborative technology workspace with laptops and digital devices',
  },
  {
    title: 'Database & Business Management Systems',
    description: 'From AI-driven automation to custom web applications and business management systems, we design and build software around how your organisation actually works.',
    image: '/assets/it-business-systems.jpg',
    alt: 'Network ports and cables in an information technology system',
  },
  {
    title: 'Web Portals & Workflow Applications',
    description: 'Our IT services are aimed at businesses and organisations that want to work more efficiently using software, automation and AI — from a single website or portal to a workflow or management system built around their processes.',
    image: '/assets/it-workflow-applications.jpg',
    alt: 'A software development screen displaying application code',
  },
];

const relatedServices = [
  { title: 'Aerospace & Drones', description: 'Emerging technology for aerospace and drone applications.', href: '/our-solutions#aerospace', image: 'https://images.unsplash.com/photo-1524143986875-3b098d78b363?auto=format&fit=crop&w=800&q=82', alt: 'Drone flying above coastal water' },
  { title: 'Agri-Tech & Robotics', description: 'Intelligent systems connecting agriculture, technology and robotics.', href: '/our-solutions#agritech', image: 'https://images.unsplash.com/photo-1501409745824-a498b0899f82?auto=format&fit=crop&w=800&q=82', alt: 'Aerial view of patterned agricultural fields' },
  { title: 'HR Solutions', description: 'People and potential across professional teams and workplaces.', href: '/our-solutions#hr-solutions', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=82', alt: 'Colleagues collaborating around a laptop' },
];

export default function WhatWeDoPage() {
  const [activeService, setActiveService] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return undefined;
    const timer = window.setTimeout(() => setActiveService((index) => (index + 1) % services.length), 5200);
    return () => window.clearTimeout(timer);
  }, [activeService, paused, reducedMotion]);

  const service = services[activeService];
  const moveToService = (nextIndex) => setActiveService((nextIndex + services.length) % services.length);

  return <main className="it-page">
    <section className="it-hero" aria-labelledby="it-hero-title">
      <img className="it-hero__image" src="/assets/what-we-do-hero.jpg" alt="Rows of network and server equipment in a data centre" fetchPriority="high" />
      <div className="it-hero__shade" />
      <div className="it-hero__content">
        <p className="it-eyebrow"><span /> Intelligent Technology. Practical Solutions.</p>
        <h1 id="it-hero-title">IT Solutions, AI &amp; Software Development</h1>
        <p className="it-hero__lead">We develop digital solutions that help businesses work smarter, faster and more efficiently using modern technologies and AI.</p>
        <a className="it-button" href="/contact">Discuss Your Project <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section className="it-services" aria-labelledby="it-services-title">
      <div className="it-services__intro">
        <p className="it-eyebrow it-eyebrow--dark">What we offer</p>
        <h2 id="it-services-title">Digital solutions built for real business needs</h2>
        <p>From AI-driven automation to custom web applications and business management systems, we design and build software around how your organisation actually works.</p>
      </div>

      <div
        className="it-service-showcase"
        role="group"
        aria-label="IT solutions slideshow"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}
      >
        <div className="it-service-showcase__image" key={service.image}>
          <img src={service.image} alt={service.alt} loading="eager" decoding="async" />
          <span className="it-service-showcase__count">{String(activeService + 1).padStart(2, '0')} <i /> {String(services.length).padStart(2, '0')}</span>
        </div>
        <div className="it-service-showcase__content" key={service.title}>
          <p className="it-eyebrow it-eyebrow--dark">IT solution {String(activeService + 1).padStart(2, '0')}</p>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <div className="it-service-showcase__controls">
            <button type="button" aria-label="Previous service" onClick={() => moveToService(activeService - 1)}>←</button>
            <div className="it-service-showcase__steps" aria-label="Choose a service">
              {services.map((item, index) => <button
                className={index === activeService ? 'is-active' : ''}
                type="button"
                aria-label={`Show ${item.title}`}
                aria-pressed={index === activeService}
                key={item.title}
                onClick={() => moveToService(index)}
              />)}
            </div>
            <button type="button" aria-label="Next service" onClick={() => moveToService(activeService + 1)}>→</button>
          </div>
        </div>
      </div>
    </section>

    <section className="it-related" aria-labelledby="it-related-title">
      <div className="it-related__intro">
        <p className="it-eyebrow">Related services</p>
        <h2 id="it-related-title">Explore Our Other Services</h2>
      </div>
      <div className="it-related__grid">
        {relatedServices.map((item) => <a className="it-related-card" href={item.href} key={item.title}>
          <img className="it-related-card__image" src={item.image} alt={item.alt} loading="lazy" decoding="async" />
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <span className="it-related-card__link">Learn more <b aria-hidden="true">↗</b></span>
        </a>)}
      </div>
    </section>

    <section className="it-cta" aria-labelledby="it-cta-title">
      <p className="it-eyebrow"><span /> ADHNA GROUP</p>
      <h2 id="it-cta-title">Let&apos;s Build What&apos;s Next Together.</h2>
      <p>Share the challenge you&apos;re working on, and let&apos;s discuss a practical way forward.</p>
      <a className="it-button" href="/contact">Discuss Your Project <span aria-hidden="true">↗</span></a>
    </section>
  </main>;
}
