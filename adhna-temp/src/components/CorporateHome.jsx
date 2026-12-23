import './CorporateHome.css';

const values = [
  { number: '01', title: 'Innovation', text: 'Stay curious, question familiar limits and look for better ways forward.' },
  { number: '02', title: 'Integrity', text: 'Act with honesty, care and respect in the choices that shape our work.' },
  { number: '03', title: 'Collaboration', text: 'Make room for different perspectives and create progress together.' },
  { number: '04', title: 'Excellence', text: 'Bring thought, craft and attention to detail to every meaningful task.' },
  { number: '05', title: 'Responsibility', text: 'Consider the people and communities touched by the ideas we put into practice.' },
  { number: '06', title: 'Continuous growth', text: 'Learn from each step, adapt with purpose and keep moving forward.' },
];

export default function CorporateHome() {
  return (
    <main className="corporate-home">
      <section className="company-hero" aria-labelledby="company-hero-title">
        <img className="company-hero__image" src="/assets/adhna-team-collaboration.jpg" alt="Colleagues sharing ideas around a table" fetchPriority="high" />
        <video className="company-hero__video" autoPlay loop muted playsInline preload="metadata" poster="/assets/adhna-team-collaboration.jpg" aria-hidden="true">
          <source src="https://videos.pexels.com/video-files/5726134/5726134-hd_1920_1080_30fps.mp4" type="video/mp4" />
        </video>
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
          <img src="/assets/home-philosophy-team.jpg" alt="A team working together in a bright shared space" loading="lazy" decoding="async" />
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
          <img src="/assets/home-commitment-engineering.jpg" alt="Colleagues listening and contributing during a working session" loading="lazy" decoding="async" />
          <figcaption>Better outcomes begin with people working together.</figcaption>
        </figure>
        <div className="company-commitment__copy">
          <p className="company-eyebrow"><span /> A promise carried forward</p>
          <h2 id="commitment-title">Progress That Creates Possibilities.</h2>
          <p>We are committed to quality, responsible innovation and continuous improvement. Each step calls for care: in how we work with people, how we build trust and how we consider the outcomes that last.</p>
          <p>Our aim is to keep learning, strengthen relationships and help turn meaningful ideas into progress people can build on.</p>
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
