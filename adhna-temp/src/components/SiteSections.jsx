import { useEffect, useRef, useState } from 'react';
import './SiteSections.css';

const unsplash = (photo, width = 900) => `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=82`;

const solutions = [
  { number: '01', title: 'Web Development', text: 'Thoughtful, responsive websites shaped around your goals and the people who use them.', supporting: 'Responsive front ends and useful integrations help businesses present services clearly, reach customers across devices, and make online journeys easier to complete.', icon: 'web', image: 'photo-1618477388954-7852f32655ec', alt: 'Developer working at a laptop in a bright workspace' },
  { number: '02', title: 'App Development', text: 'Mobile experiences designed to make useful ideas accessible wherever life happens.', supporting: 'Mobile applications can bring core services, account tools, and timely updates into one convenient experience for customers and teams on the move.', icon: 'app', image: 'photo-1748801584058-29faa47242ee', alt: 'Smartphone presented for mobile interface design' },
  { number: '03', title: 'UI/UX Design', text: 'Clear, considered interfaces that make complex journeys feel simple and intuitive.', supporting: 'From user research and wireframes to interactive prototypes and usability improvements, design choices can help businesses improve customer engagement and product usability.', icon: 'design', image: 'photo-1575089976121-8ed7b2a54265', alt: 'Designer using a laptop to develop a digital interface' },
  { number: '04', title: 'Software Development', text: 'Purpose-built software that supports the way your organization works and grows.', supporting: 'Custom platforms, workflow tools, and system integrations can reduce repetitive work and give teams software that better fits how they operate.', icon: 'code', image: 'photo-1769149068959-b11392164add', alt: 'Engineer studying a digital circuit design' },
  { number: '05', title: 'AI & Automation', text: 'Practical automation and intelligent tools to help teams work with greater focus.', supporting: 'Automation can take on repeatable tasks, while AI-assisted tools can surface patterns and support faster decisions when applied to a clear business need.', icon: 'spark', image: 'photo-1782088515741-c5209015d076', alt: 'Glowing digital circuit board representing connected intelligence' },
  { number: '06', title: 'Digital Transformation', text: 'A considered approach to bringing processes, platforms and people forward.', supporting: 'Connecting processes, platforms, and people can reduce fragmented work and make information easier to use across day-to-day operations.', icon: 'transform', image: 'photo-1522071820081-009f0129c71c', alt: 'Colleagues collaborating around a laptop' },
];

const officialFaqs = [
  { question: 'What does ADHNA GROUP PVT LTD do?', answer: '' },
  { question: 'Who does ADHNA GROUP work with?', answer: '' },
  { question: 'Where is ADHNA GROUP located?', answer: '' },
  { question: 'How do I contact ADHNA GROUP?', answer: '' },
];

function Icon({ name }) {
  const common = { width: 25, height: 25, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.55, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    web: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></>,
    app: <><rect x="7" y="2.5" width="10" height="19" rx="2" /><path d="M10 5h4M11 18.5h2" /></>,
    design: <><path d="M12 3 14.7 9.3 21 12l-6.3 2.7L12 21l-2.7-6.3L3 12l6.3-2.7L12 3Z" /><path d="m19 3 .7 2.3L22 6l-2.3.7L19 9l-.7-2.3L16 6l2.3-.7L19 3Z" /></>,
    code: <><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" /></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" /></>,
    transform: <><path d="M4 7h10a4 4 0 0 1 4 4v1m2-2-2 2-2-2M20 17H10a4 4 0 0 1-4-4v-1m-2 2 2-2 2 2" /></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function SectionHeading({ eyebrow, title, description, centered = false, titleId }) {
  return <div className={`section-heading${centered ? ' section-heading--center' : ''}`}>
    <p className="section-heading__eyebrow">{eyebrow}</p>
    <h2 id={titleId}>{title}</h2>
    {description && <p className="section-heading__description">{description}</p>}
  </div>;
}

function FooterIcon({ name }) {
  const common = { width: 17, height: 17, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.69 2.8a2 2 0 0 1-.45 2.11L8.08 9.92a16 16 0 0 0 6 6l1.29-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.69A2 2 0 0 1 22 16.92Z" /></>,
    message: <><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-4-.99L3 21l1.99-5.5a8.4 8.4 0 0 1-.99-4A8.5 8.5 0 1 1 21 11.5Z" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    globe: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" /></>,
  };
  return <svg {...common}>{paths[name]}</svg>;
}

function FAQPanel({ open, onClose }) {
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const closeButtonRef = useRef(null);
  const restoreFocusRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    restoreFocusRef.current = document.activeElement;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose(false);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      restoreFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  return <div className={`faq-widget${open ? ' is-open' : ''}`}>
    <section className="faq-panel" role="dialog" aria-modal="false" aria-labelledby="faq-title" aria-hidden={!open} inert={!open}>
      <div className="faq-panel__header">
        <div><p className="faq-panel__eyebrow">Need a hand?</p><h2 id="faq-title">Frequently asked questions</h2></div>
      </div>
      <div className="faq-panel__list">
        {officialFaqs.map((faq, index) => <article className="faq-item" key={faq.question}>
          <h3><button type="button" aria-expanded={expandedFAQ === index} aria-controls={`faq-answer-${index}`} onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}>{faq.question}<span aria-hidden="true">{expandedFAQ === index ? '−' : '+'}</span></button></h3>
          <div id={`faq-answer-${index}`} className="faq-item__answer" hidden={expandedFAQ !== index}>{faq.answer && <p>{faq.answer}</p>}</div>
        </article>)}
      </div>
    </section>
    <button className="faq-trigger" ref={closeButtonRef} type="button" aria-label={open ? 'Close frequently asked questions' : 'Open frequently asked questions'} aria-haspopup="dialog" aria-expanded={open} onClick={() => onClose(!open)}>{open ? '×' : '?'}</button>
  </div>;
}

function Footer() {
  const exploreLinks = [
    ['About', '#about'], ['IT Solutions', '#services'], ['Aerospace & Drones', '#aerospace'],
    ['Agri-Tech & Robotics', '#agritech'], ['HR Solutions', '#hr-solutions'], ['Hackathons', '#hackathons'],
    ['Campus', '#campus'], ['Projects', '#projects'], ['Careers', '#careers'], ['Contact', '#contact'],
  ];

  return <footer className="site-footer">
    <div className="site-footer__inner">
      <section className="site-footer__company" aria-label="ADHNA GROUP PVT LTD">
        <a className="site-footer__brand" href="#home" aria-label="ADHNA GROUP PVT LTD home">
          <img src="/adhna-logo.webp" alt="" />
          <span>ADHNA <b>GROUP</b><small>PVT LTD</small></span>
        </a>
        <p className="site-footer__tagline">Engineering Innovation. Empowering Futures.</p>
        <p className="site-footer__description">Aerospace and drone technology, agriculture technology, robotics, IT solutions, HR solutions and innovation programs from Tamil Nadu, India.</p>
      </section>

      <nav className="site-footer__explore" aria-label="Explore ADHNA">
        <h2>Explore</h2>
        <div className="site-footer__link-columns">
          {exploreLinks.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
        </div>
      </nav>

      <address className="site-footer__contact">
        <h2>Contact</h2>
        <a href="tel:+916382873396"><FooterIcon name="phone" /><span>+91 63828 73396</span></a>
        <a href="https://wa.me/916382873396" target="_blank" rel="noreferrer"><FooterIcon name="message" /><span>WhatsApp us</span></a>
        <a href="mailto:info@adhna.com"><FooterIcon name="mail" /><span>info@adhna.com</span></a>
        <p><FooterIcon name="pin" /><span><b>Virudhunagar Branch:</b> Opposite PRC Depot, Virudhunagar - 626001, Tamil Nadu, India</span></p>
        <p><FooterIcon name="pin" /><span><b>TIDEL Neo Branch:</b> TIDEL Neo, near Puducherry, Villupuram, Tamil Nadu, India</span></p>
        <a href="https://www.adhna.com" target="_blank" rel="noreferrer"><FooterIcon name="globe" /><span>www.adhna.com</span></a>
      </address>
    </div>
    <div className="site-footer__bottom"><p>Copyright &copy; 2026 ADHNA GROUP PVT LTD.</p></div>
  </footer>;
}

export default function SiteSections() {
  const [submitted, setSubmitted] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [interactionPaused, setInteractionPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [solutionsVisible, setSolutionsVisible] = useState(false);
  const swipeStartRef = useRef(null);
  const interactionTimerRef = useRef(null);
  const solutionStep = ((rotation % solutions.length) + solutions.length) % solutions.length;

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const section = document.querySelector('.solutions');
    if (!section) return undefined;
    const observer = new IntersectionObserver(([entry]) => setSolutionsVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isHovered || interactionPaused || reducedMotion || faqOpen || !solutionsVisible) return undefined;
    const timer = window.setTimeout(() => setRotation((current) => current + 1), 3100);
    return () => window.clearTimeout(timer);
  }, [isHovered, interactionPaused, reducedMotion, faqOpen, solutionsVisible, rotation]);

  useEffect(() => () => window.clearTimeout(interactionTimerRef.current), []);


  function pauseForInteraction() {
    setInteractionPaused(true);
    window.clearTimeout(interactionTimerRef.current);
    interactionTimerRef.current = window.setTimeout(() => setInteractionPaused(false), 6500);
  }

  function moveCarousel(direction) {
    pauseForInteraction();
    setRotation((current) => current + direction);
  }

  function handleCarouselKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      moveCarousel(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      moveCarousel(-1);
    }
  }

  function handleSwipeEnd(event) {
    if (swipeStartRef.current === null) return;
    const distance = event.clientX - swipeStartRef.current;
    swipeStartRef.current = null;
    if (Math.abs(distance) > 45) setRotation((current) => current + (distance < 0 ? 1 : -1));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return <>
    <main>
      <section className="solutions section-wrap" id="services" aria-labelledby="solutions-title">
        <SectionHeading eyebrow="What we do" title="IT solutions, thoughtfully built." description="From a first idea to a more connected operation, we bring design and technology together around your needs." centered titleId="solutions-title" />
        <div className="solutions__stage" role="group" aria-label="IT solutions carousel" aria-roledescription="carousel" aria-live="off" tabIndex="0" onKeyDown={handleCarouselKeyDown} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)} onPointerDown={(event) => { pauseForInteraction(); if (event.pointerType === 'touch') swipeStartRef.current = event.clientX; }} onPointerUp={handleSwipeEnd} onPointerCancel={() => { swipeStartRef.current = null; }}>
          <div className="solutions__viewport"><div className="solutions__cylinder" style={{ '--rotation': `${-rotation * 60}deg` }}>
          {solutions.map((item, index) => <article className={`solution-card${index === solutionStep ? ' is-active' : ''}`} key={item.number} style={{ '--panel-angle': `${index * 60}deg` }} aria-hidden={index !== solutionStep}>
            <div className="solution-card__image"><img src={unsplash(item.image, 700)} alt={item.alt} loading="lazy" decoding="async" /></div>
            <div className="solution-card__top"><span className="solution-card__icon"><Icon name={item.icon} /></span><span className="solution-card__number">{item.number}</span></div>
            <h3>{item.title}</h3><p>{item.text}</p>
            <a href="#contact" tabIndex={index === solutionStep ? 0 : -1} aria-label={`Learn more about ${item.title}`}>Learn more <span aria-hidden="true">↗</span></a>
          </article>)}
          </div></div>
          <div className="solutions__detail" key={solutionStep} aria-label={`${solutions[solutionStep].title}: ${solutions[solutionStep].text}`}>
            <p className="solutions__detail-eyebrow">IT solution</p>
            <h3>{solutions[solutionStep].title}</h3>
            <p>{solutions[solutionStep].supporting}</p>
          </div>
        </div>
      </section>

      <section className="about section-wrap" id="about">
        <div className="about__visual"><img className="about__photo" src={unsplash('photo-1522071820081-009f0129c71c', 1000)} alt="Team members collaborating around a laptop" loading="lazy" decoding="async" /><div className="about__orb" aria-hidden="true"><span /><span /><span /></div><div className="about__visual-label" aria-hidden="true">People <b>+</b> ideas <b>+</b> technology</div></div>
        <div className="about__copy">
          <SectionHeading eyebrow="About ADHNA" title="Technology with people at its centre." description="ADHNA GROUP PVT LTD is a technology-driven company bringing together digital solutions, emerging technologies and opportunities to learn and create." />
          <div className="about__principles">
            <article><h3>Our vision</h3><p>To help shape a future where technology creates meaningful possibilities for people and organizations.</p></article>
            <article><h3>Our mission</h3><p>To turn ideas into thoughtful solutions through collaboration, curiosity and purposeful technology.</p></article>
          </div>
          <a className="text-link" href="#contact">Get to know us <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="domains" aria-label="Our areas of work">
        <div className="domains__inner">
          <div className="domains__intro"><p className="section-heading__eyebrow">Beyond the screen</p><h2>Technology reaches<br />everywhere.</h2><p>Exploring connected ideas across industries, communities and the future of work.</p></div>
          <a className="domain-card" id="aerospace" href="#contact"><img className="domain-card__image" src={unsplash('photo-1524143986875-3b098d78b363', 800)} alt="Camera drone flying above coastal water" loading="lazy" decoding="async" /><span className="domain-card__index">01 / Emerging technology</span><span className="domain-card__icon" aria-hidden="true">✳</span><h3>Aerospace<br />& Drones</h3><span className="domain-card__link">Explore <b>↗</b></span></a>
          <a className="domain-card" id="agritech" href="#contact"><img className="domain-card__detail" src={unsplash('photo-1606206873764-fd15e242df52', 400)} alt="Robotic arm in a technology laboratory" loading="lazy" decoding="async" /><img className="domain-card__image" src={unsplash('photo-1501409745824-a498b0899f82', 800)} alt="Aerial view of patterned agricultural fields" loading="lazy" decoding="async" /><span className="domain-card__index">02 / Intelligent systems</span><span className="domain-card__icon" aria-hidden="true">⌘</span><h3>Agri-Tech<br />& Robotics</h3><span className="domain-card__link">Explore <b>↗</b></span></a>
          <a className="domain-card" id="hr-solutions" href="#contact"><img className="domain-card__image" src={unsplash('photo-1522071820081-009f0129c71c', 800)} alt="Colleagues collaborating in a professional meeting" loading="lazy" decoding="async" /><span className="domain-card__index">03 / People & potential</span><span className="domain-card__icon" aria-hidden="true">◌</span><h3>HR<br />Solutions</h3><span className="domain-card__link">Explore <b>↗</b></span></a>
        </div>
      </section>

      <section className="community section-wrap" id="campus">
        <div className="community__intro"><SectionHeading eyebrow="Ideas in action" title="A place to learn, build and connect." description="We believe curiosity grows when people come together to explore technology and turn ideas into something real." /></div>
        <div className="community__cards">
          <article className="community-card" id="hackathons"><img className="community-card__image" src={unsplash('photo-1522071820081-009f0129c71c', 900)} alt="Students and teammates working through a coding challenge" loading="lazy" decoding="async" /><span className="community-card__symbol">{'{ }'}</span><div><p>Build together</p><h3>Hackathons</h3><p>Spaces for creative problem-solving, experimentation and collaborative making.</p><a href="#contact">Explore hackathons <span aria-hidden="true">↗</span></a></div></article>
          <article className="community-card"><img className="community-card__image" src={unsplash('photo-1618477388954-7852f32655ec', 900)} alt="Learner practicing coding at a laptop" loading="lazy" decoding="async" /><span className="community-card__symbol">◎</span><div><p>Grow together</p><h3>Campus & learning</h3><p>Learning experiences that help students engage with technology and new ideas.</p><a href="#contact">Explore campus initiatives <span aria-hidden="true">↗</span></a></div></article>
        </div>
      </section>

      <section className="projects" id="projects">
        <div className="projects__inner section-wrap"><SectionHeading eyebrow="Selected directions" title="Possibilities worth exploring." description="Illustrative project directions show how digital tools can support different needs. These are concept examples, not client work." centered />
          <div className="projects__grid">
            <article className="project-card"><div className="project-card__art project-card__art--one"><img src={unsplash('photo-1618477388954-7852f32655ec', 900)} alt="Illustrative web development project thumbnail" loading="lazy" decoding="async" /><span className="project-card__window"><i /><i /><i /><b /></span></div><p>Concept direction / Digital platforms</p><h3>Connected service experience</h3></article>
            <article className="project-card"><div className="project-card__art project-card__art--two"><img src={unsplash('photo-1748801584058-29faa47242ee', 900)} alt="Illustrative mobile product project thumbnail" loading="lazy" decoding="async" /><span className="project-card__phone"><i /><b /><i /></span><span className="project-card__phone project-card__phone--back"><i /><b /><i /></span></div><p>Concept direction / Mobile products</p><h3>Everyday app ecosystem</h3></article>
            <article className="project-card"><div className="project-card__art project-card__art--three"><img src={unsplash('photo-1782088515741-c5209015d076', 900)} alt="Illustrative intelligent technology project thumbnail" loading="lazy" decoding="async" /><span className="project-card__rings"><i /><i /><i /></span></div><p>Concept direction / Intelligent systems</p><h3>Insight-led operations</h3></article>
          </div>
        </div>
      </section>

      <section className="careers" id="careers"><div className="careers__inner"><div><p className="section-heading__eyebrow">Careers at ADHNA</p><h2>Make room for what&apos;s next.</h2><p>Bring your curiosity, perspective and ideas to a team exploring what technology can do.</p></div><a href="#contact">Join our team <span aria-hidden="true">↗</span></a></div></section>

      <section className="contact section-wrap" id="contact">
        <div className="contact__intro"><SectionHeading eyebrow="Contact" title="Let’s start a conversation." description="Tell us a little about what you have in mind. We’d be glad to hear from you." /><p className="contact__address">ADHNA GROUP PVT LTD<br /><span>Technology, ideas and possibility.</span></p></div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-form__row"><label>Name<input name="name" type="text" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
          <div className="contact-form__row"><label>Phone <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" /></label><label>Subject<input name="subject" type="text" required /></label></div>
          <label>Message<textarea name="message" rows="4" required /></label>
          <div className="contact-form__submit"><button type="submit">Send message <span aria-hidden="true">↗</span></button>{submitted && <p role="status">Thanks. Your message is ready; connect a form delivery service to receive submissions.</p>}</div>
        </form>
      </section>
    </main>

    <div className="footer-faq-anchor">
      <FAQPanel open={faqOpen} onClose={setFaqOpen} />
    </div>
    <Footer />
  </>;
}
