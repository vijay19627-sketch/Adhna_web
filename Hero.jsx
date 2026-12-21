import './Hero.css';

function NetworkVisual() {
  const nodes = [
    { className: 'node-a', label: '01' },
    { className: 'node-b', label: '02' },
    { className: 'node-c', label: '03' },
    { className: 'node-d', label: '04' },
    { className: 'node-e', label: '05' },
  ];

  return (
    <div className="adhna-hero__visual" aria-hidden="true">
      <div className="adhna-hero__visual-grid" />
      <div className="adhna-hero__orbit adhna-hero__orbit--outer" />
      <div className="adhna-hero__orbit adhna-hero__orbit--inner" />
      <div className="adhna-hero__core">
        <span className="adhna-hero__core-mark">A</span>
        <span className="adhna-hero__core-label">Connected thinking</span>
      </div>
      <span className="adhna-hero__line adhna-hero__line--one" />
      <span className="adhna-hero__line adhna-hero__line--two" />
      <span className="adhna-hero__line adhna-hero__line--three" />
      {nodes.map(({ className, label }) => (
        <span className={`adhna-hero__node ${className}`} key={label}>{label}</span>
      ))}
      <div className="adhna-hero__visual-caption"><span /> Technology in motion</div>
      <div className="adhna-hero__visual-index">ADHNA <span>—</span> DIGITAL</div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="adhna-hero" id="home" aria-labelledby="adhna-hero-title">
      <div className="adhna-hero__inner">
        <div className="adhna-hero__content">
          <p className="adhna-hero__eyebrow"><span /> Technology for what’s next</p>
          <h1 id="adhna-hero-title">Move forward<br />with <em>clarity.</em></h1>
          <p className="adhna-hero__intro">
            ADHNA helps organizations navigate a changing digital landscape with thoughtful technology solutions built around their needs.
          </p>
          <div className="adhna-hero__actions">
            <a className="adhna-hero__button adhna-hero__button--primary" href="#services">
              Explore Our Services <span aria-hidden="true">↗</span>
            </a>
            <a className="adhna-hero__button adhna-hero__button--secondary" href="#contact">
              Contact Us <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="adhna-hero__footnote"><span className="adhna-hero__footnote-rule" />Ideas into meaningful progress</div>
        </div>
        <NetworkVisual />
      </div>
      <div className="adhna-hero__bottom-rule" />
    </section>
  );
}
