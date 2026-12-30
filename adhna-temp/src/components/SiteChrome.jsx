import { useEffect, useRef, useState } from 'react';
import './SiteSections.css';

const officialFaqs = [
  { question: 'What does ADHNA GROUP PVT LTD do?', answer: '' },
  { question: 'Who does ADHNA GROUP work with?', answer: '' },
  { question: 'Where is ADHNA GROUP located?', answer: '' },
  { question: 'How do I contact ADHNA GROUP?', answer: '' },
];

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
      <div className="faq-panel__header"><div><p className="faq-panel__eyebrow">Need a hand?</p><h2 id="faq-title">Frequently asked questions</h2></div></div>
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
    ['About', '/who-we-are'], ['IT Solutions', '/what-we-do'], ['Aerospace & Drones', '/our-solutions#aerospace'],
    ['Agri-Tech & Robotics', '/our-solutions#agritech'], ['HR Solutions', '/our-solutions#hr-solutions'], ['Hackathons', '/learning#hackathons'],
    ['Campus', '/learning#campus'], ['Projects', '/projects'], ['Careers', '/careers'], ['Contact', '/contact'],
  ];

  return <footer className="site-footer">
    <div className="site-footer__inner">
      <section className="site-footer__company" aria-label="ADHNA GROUP PVT LTD">
        <a className="site-footer__brand" href="/" aria-label="ADHNA GROUP PVT LTD home"><img src="/adhna-logo.png" alt="" /></a>
        <p className="site-footer__description">ADHNA GROUP PVT LTD brings technology, engineering and human creativity together to create thoughtful progress.</p>
      </section>
      <nav className="site-footer__explore" aria-label="Explore ADHNA">
        <h2>Explore</h2><div className="site-footer__link-columns">{exploreLinks.map(([label, href]) => <a href={href} key={label}>{label}</a>)}</div>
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

function FooterSubbar() {
  return <div className="site-subfooter">
    <div className="site-subfooter__inner">
      <nav className="site-subfooter__policies" aria-label="Policies and information">
        <span>Privacy Policy</span>
        <span>Cookie Policy</span>
        <span>Accessibility</span>
        <span>Disclaimer</span>
        <span>Security Policy</span>
        <span>Terms of Use</span>
        <span>Cookie Preferences</span>
      </nav>
      <p className="site-subfooter__copyright">© 2026 ADHNA GROUP PVT LTD. All Rights Reserved.</p>
    </div>
  </div>;
}

export default function SiteChrome() {
  return <>
    <Footer />
    <FooterSubbar />
  </>;
}
