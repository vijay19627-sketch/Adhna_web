import './Hero.css';

const heroImage = 'https://images.unsplash.com/photo-1782088515741-c5209015d076?auto=format&fit=crop&w=1400&q=85';

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow"><span /> Innovation <b>&middot;</b> Technology <b>&middot;</b> Growth</p>
          <h1 id="hero-title">Building Digital Experiences <em>That Matter.</em></h1>
          <p className="hero__description">
            We help businesses and individuals transform ideas into powerful digital solutions through innovative technology.
          </p>
          <div className="hero__actions">
            <a className="hero__button hero__button--primary" href="#contact">Let&apos;s Talk <span aria-hidden="true">&#8599;</span></a>
            <a className="hero__button hero__button--secondary" href="#services">Explore Our Solutions <span aria-hidden="true">&#8594;</span></a>
          </div>
          <div className="hero__note"><span /> Thoughtful technology. Meaningful progress.</div>
        </div>
        <div className="hero__art" aria-hidden="true">
          <div className="hero__art-halo" />
          <div className="hero__art-grid" />
          <img src={heroImage} alt="Abstract circuit board with glowing digital connections" fetchPriority="high" />
          <span className="hero__art-orbit hero__art-orbit--one" />
          <span className="hero__art-orbit hero__art-orbit--two" />
          <span className="hero__art-dot hero__art-dot--one" />
          <span className="hero__art-dot hero__art-dot--two" />
          <span className="hero__art-caption">Ideas, made tangible</span>
        </div>
      </div>
      <a className="hero__scroll" href="#services"><span /> Discover what we do</a>
    </section>
  );
}
