import { useEffect, useState } from 'react';
import './About.css';

const CORE_VALUES = [
  {
    icon: 'innovation',
    title: 'Innovation',
    description:
      'We embrace creativity and emerging technologies to develop meaningful digital solutions.',
  },
  {
    icon: 'integrity',
    title: 'Integrity',
    description:
      'We value honesty, transparency and accountability throughout every client relationship.',
  },
  {
    icon: 'collaboration',
    title: 'Collaboration',
    description:
      'We believe the best solutions emerge when diverse perspectives and expertise come together.',
  },
  {
    icon: 'excellence',
    title: 'Excellence',
    description:
      'We strive for quality, reliability and attention to detail in everything we develop.',
  },
  {
    icon: 'client',
    title: 'Client-Focused Development',
    description:
      "We place our clients' needs, objectives and visions at the centre of our development process.",
  },
  {
    icon: 'improvement',
    title: 'Continuous Improvement',
    description:
      'We continuously learn, adapt and refine our approach to deliver better solutions.',
  },
];

const DIFFERENTIATORS = [
  'Tailored digital solutions',
  'Research-driven development',
  'Collaborative client relationships',
  'Scalable and reliable technology',
  'Transparent communication',
  'Commitment to continuous improvement',
];

const FOUNDERS = [
  {
    name: 'Frank Bahle',
    title: 'Co-founder · Software Development & Engineering',
    image: '/team/frankbahle.jpeg',
    imagePosition: '50% 32%',
    linkedIn: 'https://www.linkedin.com/in/frank-bahle-17680137a/',
  },
  {
    name: 'Olugaho Mungoni',
    title: 'Co-founder · Business Strategy & Client Relations',
    image: '/team/olugaho-mungoni.jpg',
    imagePosition: '50% 32%',
    linkedIn: 'https://www.linkedin.com/in/olugaho-mungoni-023891303/',
  },
  {
    name: 'Vukosi Shikwambana',
    title: 'Co-founder · Software Development & Digital Innovation',
    image: '/team/vukosi-shikwambana.jpg',
    imagePosition: '50% 50%',
    linkedIn: 'https://www.linkedin.com/in/vukosi-shikwambana-uj/',
  },
];

const VALUE_ICON_PATHS = {
  innovation: (
    <>
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14ZM5 16l.7 1.3L7 18l-1.3.7L5 20l-.7-1.3L3 18l1.3-.7L5 16Z" />
    </>
  ),
  integrity: (
    <>
      <path d="M12 3 20 6v5c0 5-3.4 8.3-8 10-4.6-1.7-8-5-8-10V6l8-3Z" />
      <path d="m8.5 12 2.2 2.2 4.8-4.8" />
    </>
  ),
  collaboration: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3 20v-1a6 6 0 0 1 12 0v1H3Zm13-9a3 3 0 1 0-1.3-5.7M17 14a5 5 0 0 1 4 5v1h-3" />
    </>
  ),
  excellence: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" />
      <path d="m12 12 7-7" />
    </>
  ),
  client: (
    <>
      <path d="M12 20s-8-4.7-8-10a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.3-8 10-8 10Z" />
      <path d="M8.5 12h2l1.2-2.2 1.6 4.4 1.1-2.2h1.1" />
    </>
  ),
  improvement: (
    <>
      <path d="M20 7v5h-5M4 17v-5h5" />
      <path d="M5.5 9a7 7 0 0 1 11.6-2.2L20 12M4 12l2.9 5.2A7 7 0 0 0 18.5 15" />
    </>
  ),
};

function ValueIcon({ name }) {
  return (
    <svg
      className="about-value-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {VALUE_ICON_PATHS[name]}
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M5.2 3.5a2.1 2.1 0 1 0 0 4.2 2.1 2.1 0 0 0 0-4.2ZM3.4 9.2H7v11.3H3.4V9.2Zm5.8 0h3.4v1.5h.1a3.7 3.7 0 0 1 3.3-1.8c3.5 0 4.2 2.3 4.2 5.3v6.3h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.7H9.2V9.2Z" />
    </svg>
  );
}

function FounderCard({ founder }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <article className="about-founder-card">
      <div className="about-founder-portrait">
        <div className="about-portrait-placeholder" aria-hidden="true">
          <span className="about-portrait-orbit" />
          <span className="about-portrait-caption">VFO_DEV · FOUNDING TEAM</span>
        </div>
        {!imageUnavailable && (
          <img
            className={`about-founder-image${imageLoaded ? ' about-founder-image-loaded' : ''}`}
            src={founder.image}
            alt={`${founder.name}, ${founder.title}`}
            loading="lazy"
            style={{ objectPosition: founder.imagePosition || '50% 50%' }}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageUnavailable(true)}
          />
        )}
      </div>
      <div className="about-founder-info">
        <span className="about-founder-role">FOUNDING TEAM</span>
        <h3>{founder.name}</h3>
        <p className="about-founder-title">{founder.title}</p>
        <a
          className="about-linkedin-link"
          href={founder.linkedIn}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${founder.name}'s LinkedIn profile (opens in a new tab)`}
        >
          <LinkedInIcon />
          LinkedIn
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

function About({
  onExploreServices,
  onDiscoverVision,
  onContactClick,
}) {
  const [reduceMotion, setReduceMotion] = useState(() => (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));

  useEffect(() => {
    window.scrollTo(0, 0);

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReduceMotion(preference.matches);

    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  const handleMeetTeam = () => {
    document.getElementById('about-founders')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const heroStyle = {
    minHeight: '42vh',
    marginTop: '-110px',
    paddingTop: '126px',
    paddingBottom: '40px',
  };

  const whyLayoutStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '32px',
    alignItems: 'start',
  };

  const differentiatorsListStyle = {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    minWidth: 0,
  };

  const differentiatorItemStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '16px',
    whiteSpace: 'nowrap',
  };

  return (
    <div className="about-page">
      <section
        className="about-hero"
        style={heroStyle}
        aria-labelledby="about-hero-title"
      >
        <video
          className="about-hero-video"
          src="/hero1-optimized.mp4"
          poster="/hero1-poster.webp"
          autoPlay={!reduceMotion}
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="about-hero-overlay" aria-hidden="true" />
        <div className="about-hero-content">
          <span className="about-eyebrow">ABOUT VFO_DEV</span>
          <h1 id="about-hero-title">Turning Vision into Digital Reality.</h1>
          <p>
            We are a team of passionate innovators, developers and strategic
            thinkers united by a shared belief that technology has the power
            to transform ideas into meaningful digital experiences.
          </p>
          <div className="about-hero-actions">
            <button
              className="about-button about-button-light"
              type="button"
              onClick={handleMeetTeam}
            >
              Meet Our Team
              <span aria-hidden="true">↓</span>
            </button>
            <button
              className="about-button about-button-outline"
              type="button"
              onClick={onExploreServices}
            >
              Explore Our Services
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
        <span className="about-hero-index" aria-hidden="true">
          PEOPLE <span> / </span> PURPOSE <span> / </span> POSSIBILITIES
        </span>
      </section>

      <section className="about-section about-who" aria-labelledby="about-who-title">
        <div className="about-container about-who-layout">
          <div className="about-who-copy">
            <span className="about-kicker">WHO WE ARE</span>
            <h2 id="about-who-title">Where Ideas Meet Innovation.</h2>
            <p>
              VFO_DEV is a software development agency founded on the belief
              that every great digital solution begins with an idea.
            </p>
            <p>
              Bringing together expertise in software engineering, technology,
              mathematics and business strategy, our team works collaboratively
              to develop digital solutions that address real-world needs.
            </p>
            <p>
              We believe that successful software goes beyond functionality.
              It should create value, solve meaningful problems and contribute
              to the growth of the businesses and individuals we serve.
            </p>
            <p>
              Our approach combines research, innovation, strategic thinking
              and technical development to deliver solutions tailored to each
              client&apos;s unique vision.
            </p>
          </div>
          <div className="about-editorial-art" aria-hidden="true">
            <div className="about-editorial-ring about-editorial-ring-outer" />
            <div className="about-editorial-ring about-editorial-ring-inner" />
            <div className="about-editorial-core">
              <span>IDEA</span>
              <span className="about-editorial-arrow">↓</span>
              <span>IMPACT</span>
            </div>
            <span className="about-editorial-node about-editorial-node-one" />
            <span className="about-editorial-node about-editorial-node-two" />
            <span className="about-editorial-node about-editorial-node-three" />
            <span className="about-editorial-label">THOUGHTFUL BY DESIGN</span>
            <span className="about-editorial-coordinate">VFO / 01</span>
          </div>
        </div>
      </section>

      <section className="about-mission" aria-labelledby="about-mission-title">
        <div className="about-container about-mission-layout">
          <div className="about-mission-mark" aria-hidden="true">
            <svg viewBox="0 0 72 72" fill="none">
              <circle cx="36" cy="36" r="29" />
              <circle cx="36" cy="36" r="18" />
              <path d="M36 17v19l14 9" />
              <circle cx="36" cy="36" r="3" />
            </svg>
          </div>
          <div className="about-mission-copy">
            <span className="about-kicker">OUR MISSION</span>
            <h2 id="about-mission-title">Driven by Purpose.</h2>
            <p>
              To transform ideas into accessible, innovative and reliable
              digital solutions that empower individuals, businesses and
              organisations to achieve their goals.
            </p>
            <button
              className="about-inline-link"
              type="button"
              onClick={onDiscoverVision}
            >
              Discover Our Vision
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <span className="about-mission-decoration" aria-hidden="true">
            MISSION / 01
          </span>
        </div>
      </section>

      <section
        className="about-section about-values"
        aria-labelledby="about-values-title"
      >
        <div className="about-container">
          <div className="about-section-heading">
            <span className="about-kicker">WHAT GUIDES US</span>
            <h2 id="about-values-title">
              The Principles Behind Everything We Build.
            </h2>
          </div>
          <div className="about-values-grid">
            {CORE_VALUES.map((value) => (
              <article className="about-value-card" key={value.title}>
                <div className="about-value-card-top">
                  <span className="about-value-icon-wrap">
                    <ValueIcon name={value.icon} />
                  </span>
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-why" aria-labelledby="about-why-title">
        <div className="about-container about-why-layout" style={whyLayoutStyle}>
          <div className="about-why-intro">
            <span className="about-kicker">WHY CHOOSE VFO_DEV?</span>
            <h2 id="about-why-title">More Than Just Code.</h2>
            <p>
              We bring thoughtful planning, open collaboration and technical
              care to every stage of creating a digital solution.
            </p>
          </div>
          <ul className="about-differentiators" style={differentiatorsListStyle}>
            {DIFFERENTIATORS.map((item) => (
              <li key={item} style={differentiatorItemStyle}>
                <span>{item}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="m5 12 4 4L19 6" />
                </svg>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="about-section about-founders"
        id="about-founders"
        aria-labelledby="about-founders-title"
      >
        <div className="about-container">
          <div className="about-section-heading about-founders-heading">
            <span className="about-kicker">MEET THE FOUNDERS</span>
            <h2 id="about-founders-title">The People Behind the Vision.</h2>
            <p>Three co-founders. Diverse expertise. One shared vision.</p>
          </div>
          <div className="about-founders-grid">
            {FOUNDERS.map((founder) => (
              <FounderCard founder={founder} key={founder.name} />
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta" aria-labelledby="about-cta-title">
        <div className="about-cta-inner">
          <span className="about-kicker">LET&apos;S START SOMETHING</span>
          <h2 id="about-cta-title">
            Great Ideas Begin With a Conversation.
          </h2>
          <p>
            Whether you already have a vision or you&apos;re still exploring
            the endless possibilities of technology, we&apos;re here to help
            bring your ideas to life.
          </p>
          <button
            className="about-button about-button-light"
            type="button"
            onClick={onContactClick}
          >
            Let&apos;s Build Together
            <span aria-hidden="true">↗</span>
          </button>
        </div>
        <span className="about-cta-mark" aria-hidden="true">VFO_DEV</span>
      </section>
    </div>
  );
}

export default About;