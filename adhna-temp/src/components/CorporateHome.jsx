import { useEffect, useState } from 'react';
import './CorporateHome.css';

const heroSlides = [
  { src: '/assets/hero-software-code.jpg', alt: 'Close-up of software code representing web and software development' },
  { src: '/assets/hero-embedded-systems.jpg', alt: 'Embedded systems prototype board with connected electronic components', mirrored: true },
  { src: '/assets/hero-drone-assembly.jpg', alt: 'Close-up of drone cameras and electronic components representing aerospace technology development', mirrored: true },
  { src: '/assets/hero-software-interface.jpg', alt: 'Laptop displaying software code in a dark development workspace' },
  { src: '/assets/hero-electronics-hardware.jpg', alt: 'Close-up of a circuit board and electronic components', mirrored: true },
];

const values = [
  { number: '01', title: 'Innovation', text: 'Stay curious, question familiar limits and look for better ways forward.' },
  { number: '02', title: 'Integrity', text: 'Act with honesty, care and respect in the choices that shape our work.' },
  { number: '03', title: 'Collaboration', text: 'Make room for different perspectives and create progress together.' },
  { number: '04', title: 'Excellence', text: 'Bring thought, craft and attention to detail to every meaningful task.' },
  { number: '05', title: 'Responsibility', text: 'Consider the people and communities touched by the ideas we put into practice.' },
  { number: '06', title: 'Continuous growth', text: 'Learn from each step, adapt with purpose and keep moving forward.' },
];

const frequentlyAskedQuestions = [
  {
    question: 'What does ADHNA GROUP PVT LTD do?',
    answer: 'ADHNA GROUP PVT LTD is a technology and innovation company in Tamil Nadu. We provide IT solutions and software development, aerospace and drone technology, agriculture technology and robotics, HR and recruitment services, campus partnerships, and hackathon and internship programs.',
  },
  {
    question: 'Who does ADHNA GROUP work with?',
    answer: 'We work with businesses that need software, AI, automation, aerospace, agriculture technology or talent; colleges and educational institutions on technology demonstrations, hackathons and campus recruitment; and students and professionals looking for internships and career opportunities.',
  },
  {
    question: 'Where is ADHNA GROUP located?',
    answer: 'We have two offices in Tamil Nadu: Opposite PRC Depot, Virudhunagar – 626001; and TIDEL Neo, near Puducherry, Villupuram.',
  },
  {
    question: 'How do I contact ADHNA GROUP?',
    answer: 'Call or WhatsApp +91 63828 73396, email info@adhna.com, or send an enquiry through our Contact page.',
  },
];

export default function CorporateHome() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <main className="corporate-home">
      <section className="company-hero" aria-labelledby="company-hero-title">
        <div className="company-hero__slides" aria-hidden="true">
          {heroSlides.map((slide, index) => (
            <img
              className={`company-hero__image${activeSlide === index ? ' is-active' : ''}${slide.mirrored ? ' company-hero__image--mirrored' : ''}`}
              src={slide.src}
              alt={slide.alt}
              key={slide.src}
              fetchPriority={index === 0 ? 'high' : undefined}
            />
          ))}
        </div>
        <div className="company-hero__shade" />
        <div className="company-hero__content">
          <p className="company-eyebrow"><span /> ADHNA GROUP PVT LTD</p>
          <h1 id="company-hero-title">Progress,<br /><em>with purpose.</em></h1>
          <p className="company-hero__lead">Building a future where technology, engineering and human creativity come together to create meaningful progress.</p>
          <div className="company-hero__actions">
            <a className="company-button company-button--light" href="#philosophy">Explore Our Story <span aria-hidden="true">↓</span></a>
            <a className="company-button company-button--outline" href="/contact">Contact Us <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <a className="company-hero__scroll" href="#philosophy"><span /> Scroll to explore</a>
      </section>

      <section className="company-philosophy" id="philosophy" aria-labelledby="philosophy-title">
        <div className="company-philosophy__copy">
          <p className="company-eyebrow company-eyebrow--dark">A belief in useful progress</p>
          <h2 id="philosophy-title">Driven by Purpose.<br /><em>Inspired by Possibilities.</em></h2>
          <p>Innovation matters when it meets real needs. We approach new ideas with curiosity, look beyond familiar limits and turn possibility into practical progress.</p>
          <p>By listening, learning and working with care, we aim to create opportunities that can serve people today and open new paths for generations to come.</p>
        </div>
        <figure className="company-philosophy__visual">
          <img src="/assets/image.png" alt="Indian software engineer working on code at a computer" loading="lazy" decoding="async" />
          <figcaption><span>01</span> Purpose gives possibility direction.</figcaption>
        </figure>
      </section>

      <section className="company-vision" aria-labelledby="vision-title">
        <img className="company-vision__image" src="/assets/home-vision-infrastructure.jpg" alt="Modern city buildings looking upward into the open sky" loading="lazy" decoding="async" />
        <div className="company-vision__shade" />
        <div className="company-vision__content">
          <p className="company-eyebrow"><span /> A vision for tomorrow</p>
          <h2 id="vision-title">Shaping What<br /><em>Comes Next.</em></h2>
          <p>The future is shaped by the choices we make now. We look ahead with an open mind, pairing ambition with thoughtful action and a belief that progress should create room for more people to take part.</p>
          <span className="company-vision__index">ADHNA <i /> FORWARD, WITH PURPOSE</span>
        </div>
      </section>

      <section className="company-values" aria-labelledby="values-title">
        <div className="company-values__intro">
          <p className="company-eyebrow company-eyebrow--dark">Principles in practice</p>
          <h2 id="values-title">What Defines Us</h2>
          <p>How we think and work matters as much as what we create. These principles guide the way we move forward.</p>
        </div>
        <div className="company-values__list">
          {values.map((value) => (
            <article className="company-value" key={value.number}>
              <span className="company-value__number">{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="company-commitment" aria-labelledby="commitment-title">
        <figure className="company-commitment__visual">
          <img src="/assets/home-vision-robotics.jpg" alt="Robotics technology in a modern engineering environment" loading="lazy" decoding="async" />
          <figcaption>Better outcomes begin with people working together.</figcaption>
        </figure>
        <div className="company-commitment__copy">
          <p className="company-eyebrow"><span /> A promise carried forward</p>
          <h2 id="commitment-title">Progress That Creates Possibilities.</h2>
          <p>We are committed to quality, responsible innovation and continuous improvement. Each step calls for care: in how we work with people, how we build trust and how we consider the outcomes that last.</p>
          <p>Our aim is to keep learning, strengthen relationships and help turn meaningful ideas into progress people can build on.</p>
        </div>
      </section>

      <section className="company-faq" aria-labelledby="company-faq-title">
        <div className="company-faq__intro">
          <p className="company-eyebrow company-eyebrow--dark">Answers, made clear</p>
          <h2 id="company-faq-title">Frequently Asked Questions</h2>
          <p>Learn more about ADHNA GROUP, the people we work with and how to get in touch.</p>
        </div>
        <div className="company-faq__list">
          {frequentlyAskedQuestions.map((faq) => (
            <details className="company-faq__item" key={faq.question}>
              <summary>{faq.question}<span aria-hidden="true">+</span></summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="company-close" aria-labelledby="company-close-title">
        <div className="company-close__rule" />
        <p className="company-eyebrow"><span /> The next chapter is shared</p>
        <h2 id="company-close-title">The Future Is Built Together.</h2>
        <p>Every meaningful journey begins with an idea. At ADHNA, we believe in turning possibilities into progress.</p>
        <a className="company-button company-button--blue" href="/contact">Contact Us <span aria-hidden="true">↗</span></a>
      </section>
    </main>
  );
}
