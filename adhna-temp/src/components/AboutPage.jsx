import './AboutPage.css';

const coreValues = [
  'Innovation',
  'Integrity',
  'Practical Learning',
  'Collaboration',
  'Continuous Improvement',
  'Customer Focus',
];

const approachAreas = ['IT', 'Aerospace', 'Drones', 'Agriculture Robotics'];

export default function AboutPage() {
  return <main className="about-page">
    <section className="about-hero" aria-labelledby="about-title">
      <img className="about-hero__image" src="/assets/about.jpg" alt="An engineer assembling electronics at a technology workbench" fetchPriority="high" />
      <div className="about-hero__shade" />
      <div className="about-hero__content">
        <p className="about-eyebrow"><span /> Who we are</p>
        <h1 id="about-title">About ADHNA<br /><em>GROUP PVT LTD</em></h1>
        <p className="about-hero__lead">ADHNA GROUP PVT LTD focuses on technology development, practical innovation, skill development and workforce solutions. Our work connects software, emerging technologies, industry-oriented learning and talent opportunities.</p>
        <a className="about-button about-button--light" href="#vision-mission">Our Vision &amp; Mission <span aria-hidden="true">↘</span></a>
      </div>
      <span className="about-hero__index">01 <i /> ABOUT ADHNA</span>
    </section>

    <section className="about-purpose" id="vision-mission" aria-labelledby="purpose-title">
      <div className="about-purpose__intro">
        <p className="about-eyebrow about-eyebrow--dark">Our purpose</p>
        <h2 id="purpose-title">Vision &amp;<br /><em>Mission.</em></h2>
        <p>Vision, mission and commitment guide our work.</p>
      </div>
      <div className="about-purpose__grid">
        <article className="about-purpose-card">
          <span>01 / OUR VISION</span>
          <h3>Our Vision</h3>
          <p>To be a leading innovation-driven company creating meaningful impact through technology, practical knowledge and collaboration.</p>
        </article>
        <article className="about-purpose-card about-purpose-card--dark">
          <span>02 / OUR MISSION</span>
          <h3>Our Mission</h3>
          <p>To develop practical solutions, build talent and drive innovation across industries and communities.</p>
        </article>
        <div className="about-purpose__commitment">
          <span>03 / OUR COMMITMENT</span>
          <h3>Our Commitment</h3>
          <p>We are committed to continuous improvement, responsible technology development and creating opportunities for a better future.</p>
        </div>
      </div>
    </section>

    <section className="about-approach" aria-labelledby="approach-title">
      <div className="about-approach__intro">
        <p className="about-eyebrow about-eyebrow--dark">How we work</p>
        <h2 id="approach-title">Our Approach<br /><em>to Innovation.</em></h2>
      </div>
      <div className="about-approach__content">
        <p>ADHNA GROUP PVT LTD is a technology and innovation-driven company working across IT solutions, aerospace and drone technology, and agriculture technology and robotics. We bring engineering and digital innovation together with practical, industry-oriented work to help organisations and institutions move forward.</p>
        <ul className="about-approach__areas" aria-label="Areas where ADHNA brings technology and engineering together">
          {approachAreas.map((area, index) => <li key={area}><span>{String(index + 1).padStart(2, '0')}</span>{area}</li>)}
        </ul>
      </div>
    </section>

    <section className="about-values" aria-labelledby="values-title">
      <div className="about-values__image" role="img" aria-label="Indian engineering students working with circuit boards and testing equipment in an electronics lab" />
      <div className="about-values__content">
        <p className="about-eyebrow"><span /> Core values</p>
        <h2 id="values-title">What guides<br /><em>our work.</em></h2>
        <ul className="about-values__list">
          {coreValues.map((value, index) => <li key={value}><span>{String(index + 1).padStart(2, '0')}</span>{value}</li>)}
        </ul>
      </div>
    </section>

    <section className="about-contact" aria-labelledby="about-contact-title">
      <p className="about-eyebrow about-eyebrow--dark">Work with us</p>
      <h2 id="about-contact-title">Let’s create<br /><em>something meaningful.</em></h2>
      <p>Whether you&apos;re a business, institution or learner — let&apos;s create something meaningful.</p>
      <div className="about-contact__details">
        <a href="tel:+916382873396">+91 63828 73396</a>
        <a href="mailto:hr@adhna.com">hr@adhna.com</a>
      </div>
      <a className="about-button about-button--blue" href="/contact">Contact Our Team <span aria-hidden="true">↗</span></a>
    </section>
  </main>;
}
