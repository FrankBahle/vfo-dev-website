import { useEffect, useRef, useState } from 'react';

const HERO3_VIDEO = '/hero1-optimized.mp4';

const VISION_THEME = {
  green: '#1b4d2e',
  greenBlur: 'rgba(27, 77, 46, 0.32)',
  greenSoft: 'rgba(27, 77, 46, 0.16)',
  greenTint: 'rgba(255, 255, 255, 0.28)',
  black: '#111111',
  muted: '#444444',
  white: '#ffffff',
  softWhite: 'rgba(255, 255, 255, 0.92)',
  border: 'rgba(17, 17, 17, 0.12)',
};

const VISION_PILLARS = [
  {
    title: 'Affordable, Practical Software',
    summary:
      'Great software should not be locked behind enterprise budgets. We build reliable websites and digital systems priced fairly so early-stage startups and growing teams can launch without financial strain.',
  },
  {
    title: 'Guidance From a Fresh Perspective',
    summary:
      'Whether you are starting from a rough idea or modernizing an established organization, we work alongside you—translating complex technical choices into clear, practical steps that move your mission forward.',
  },
  {
    title: 'Innovation That Creates Real Value',
    summary:
      'Technology matters most when it improves everyday life. Our long-term goal is to build tools that help organizations grow, serve their communities better, and leave a positive mark on society.',
  },
];

function Vision({ onContactClick, onExploreServices }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pulsePhase, setPulsePhase] = useState(0);
  const [headingVisible, setHeadingVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([false, false, false]);

  const headingRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const orbitTimer = setInterval(() => {
      setPulsePhase((prev) => (prev + 1) % 360);
    }, 50);

    return () => clearInterval(orbitTimer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          if (entry.target === headingRef.current) {
            setHeadingVisible(true);
            observer.unobserve(entry.target);
          } else {
            const idx = Number(entry.target.dataset.cardIndex);
            if (!Number.isNaN(idx)) {
              setVisibleCards((prev) => {
                if (prev[idx]) return prev;
                const next = [...prev];
                next[idx] = true;
                return next;
              });
              observer.unobserve(entry.target);
            }
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    if (headingRef.current) {
      observer.observe(headingRef.current);
    }

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const angleRad = (pulsePhase * Math.PI) / 180;
  const orbitDotX = 60 + Math.cos(angleRad) * 42;
  const orbitDotY = 60 + Math.sin(angleRad) * 42;

  const styles = {
    pageWrap: {
      width: '100%',
      backgroundColor: VISION_THEME.white,
    },
    visionHero: {
      position: 'relative',
      width: '100%',
      minHeight: '52vh',
      marginTop: '-110px',
      paddingTop: '142px',
      paddingBottom: '56px',
      paddingLeft: '24px',
      paddingRight: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      backgroundColor: VISION_THEME.green,
      boxSizing: 'border-box',
    },
    heroVideo: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      zIndex: 0,
      filter: 'brightness(0.86) contrast(1.05)',
      pointerEvents: 'none',
    },
    partialGreenBlur: {
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      pointerEvents: 'none',
      background: `
        radial-gradient(circle at 20% 25%, ${VISION_THEME.greenBlur} 0%, ${VISION_THEME.greenSoft} 45%, rgba(17, 17, 17, 0.52) 100%),
        linear-gradient(135deg, rgba(27, 77, 46, 0.36) 0%, rgba(27, 77, 46, 0.12) 55%, rgba(17, 17, 17, 0.56) 100%)
      `,
      backdropFilter: 'blur(3px)',
      WebkitBackdropFilter: 'blur(3px)',
    },
    heroContent: {
      position: 'relative',
      zIndex: 2,
      width: '100%',
      maxWidth: '980px',
      margin: '0 auto',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '28px',
      color: VISION_THEME.white,
    },
    heroTextWrap: {
      flex: '1 1 540px',
      textAlign: 'left',
    },
    eyebrow: {
      display: 'inline-block',
      fontSize: '0.82rem',
      fontWeight: 700,
      letterSpacing: '0.09em',
      textTransform: 'uppercase',
      color: VISION_THEME.softWhite,
      marginBottom: '10px',
    },
    heroHeading: {
      margin: '0 0 14px',
      fontSize: 'clamp(1.9rem, 4vw, 2.6rem)',
      fontWeight: 800,
      lineHeight: 1.12,
      letterSpacing: '-0.02em',
      color: VISION_THEME.white,
      textShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
    },
    heroLead: {
      margin: 0,
      fontSize: '1.04rem',
      lineHeight: 1.65,
      color: VISION_THEME.softWhite,
    },
    graphicBox: {
      width: '120px',
      height: '120px',
      borderRadius: '20px',
      backgroundColor: 'rgba(17, 17, 17, 0.42)',
      border: '1px solid rgba(255, 255, 255, 0.24)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    bodySection: {
      width: '100%',
      maxWidth: '980px',
      margin: '0 auto',
      padding: '52px 24px 72px',
      boxSizing: 'border-box',
    },
    pillarsHeadingWrap: (isVisible) => ({
      marginBottom: '22px',
      opacity: isVisible ? 1 : 0,
      transform: isVisible
        ? 'translateY(0) scale(1)'
        : 'translateY(22px) scale(0.98)',
      transition:
        'opacity 0.55s ease, transform 0.65s cubic-bezier(0.34, 1.56, 0.64, 1)',
    }),
    pillarsSubLabel: {
      display: 'block',
      fontSize: '0.78rem',
      fontWeight: 700,
      letterSpacing: '0.09em',
      textTransform: 'uppercase',
      color: VISION_THEME.green,
      marginBottom: '6px',
    },
    pillarsHeading: {
      margin: 0,
      fontSize: 'clamp(1.5rem, 3vw, 2rem)',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      color: VISION_THEME.black,
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
      gap: '20px',
      marginBottom: '32px',
    },
    pillarCard: (isShown, isHovered, index) => ({
      backgroundColor: VISION_THEME.white,
      border: `1.5px solid ${isHovered ? VISION_THEME.green : VISION_THEME.border}`,
      borderRadius: '20px',
      padding: '28px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      opacity: isShown ? 1 : 0,
      transform: !isShown
        ? 'translateY(34px) scale(0.95)'
        : isHovered
          ? 'translateY(-6px) scale(1.01)'
          : 'translateY(0) scale(1)',
      boxShadow: isHovered
        ? '0 16px 30px rgba(27, 77, 46, 0.12)'
        : '0 4px 14px rgba(17, 17, 17, 0.04)',
      transition: isShown
        ? `opacity 0.5s ease ${index * 0.1}s, transform 0.7s cubic-bezier(0.34, 1.56, 0.64, 1) ${index * 0.1}s, border-color 0.25s ease, box-shadow 0.25s ease`
        : 'opacity 0.3s ease, transform 0.3s ease',
    }),
    cardTitle: {
      margin: 0,
      fontSize: '1.2rem',
      fontWeight: 700,
      color: VISION_THEME.black,
      lineHeight: 1.3,
    },
    cardText: {
      margin: 0,
      fontSize: '0.96rem',
      lineHeight: 1.6,
      color: VISION_THEME.muted,
    },
    ctaStrip: {
      backgroundColor: VISION_THEME.black,
      color: VISION_THEME.white,
      borderRadius: '20px',
      padding: '28px 32px',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '18px',
    },
    ctaTitle: {
      margin: '0 0 4px',
      fontSize: '1.2rem',
      fontWeight: 700,
      color: VISION_THEME.white,
    },
    ctaSub: {
      margin: 0,
      fontSize: '0.94rem',
      color: 'rgba(255, 255, 255, 0.78)',
    },
    ctaActions: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px',
    },
    primaryBtn: {
      backgroundColor: VISION_THEME.green,
      color: VISION_THEME.white,
      border: `1.5px solid ${VISION_THEME.green}`,
      borderRadius: '999px',
      padding: '11px 22px',
      fontSize: '0.92rem',
      fontWeight: 700,
      cursor: 'pointer',
    },
    secondaryBtn: {
      backgroundColor: 'transparent',
      color: VISION_THEME.white,
      border: '1.5px solid rgba(255, 255, 255, 0.35)',
      borderRadius: '999px',
      padding: '11px 22px',
      fontSize: '0.92rem',
      fontWeight: 600,
      cursor: 'pointer',
    },
  };

  return (
    <section id="vision" style={styles.pageWrap} aria-label="VFO_DEV Vision">
      <div style={styles.visionHero}>
        <video
          src={HERO3_VIDEO}
          poster="/hero1-poster.webp"
          style={styles.heroVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        />
        <div style={styles.partialGreenBlur} />

        <div style={styles.heroContent}>
          <div style={styles.heroTextWrap}>
            <span style={styles.eyebrow}>Our Vision</span>
            <h1 style={styles.heroHeading}>
              Shaping the world through accessible, purposeful technology.
            </h1>
            <p style={styles.heroLead}>
              At VFO_DEV, we believe meaningful innovation starts when good ideas
              get the right technical foundation. We build affordable websites and
              software systems that help young startups and established
              organizations grow, rethink how they work, and create lasting value
              for the communities they serve.
            </p>
          </div>

          <div style={styles.graphicBox} aria-hidden="true">
            <svg width="120" height="120" viewBox="0 0 120 120">
              <circle
                cx="60"
                cy="60"
                r="42"
                fill="none"
                stroke={VISION_THEME.greenTint}
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <circle
                cx="60"
                cy="60"
                r="22"
                fill="rgba(27, 77, 46, 0.45)"
                stroke="#ffffff"
                strokeWidth="2"
              />
              <circle cx="60" cy="60" r="6" fill="#ffffff" />
              <circle cx={orbitDotX} cy={orbitDotY} r="5" fill="#ffffff" />
            </svg>
          </div>
        </div>
      </div>

      <div style={styles.bodySection}>
        <div ref={headingRef} style={styles.pillarsHeadingWrap(headingVisible)}>
          <span style={styles.pillarsSubLabel}>What Drives Us</span>
          <h2 style={styles.pillarsHeading}>Three Core Pillars</h2>
        </div>

        <div style={styles.grid}>
          {VISION_PILLARS.map((pillar, idx) => {
            const isShown = visibleCards[idx];
            const isHovered = hoveredIndex === idx;
            return (
              <article
                key={pillar.title}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-card-index={idx}
                style={styles.pillarCard(isShown, isHovered, idx)}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <h3 style={styles.cardTitle}>{pillar.title}</h3>
                <p style={styles.cardText}>{pillar.summary}</p>
              </article>
            );
          })}
        </div>

        <div style={styles.ctaStrip}>
          <div>
            <h3 style={styles.ctaTitle}>Have an idea worth building?</h3>
            <p style={styles.ctaSub}>
              Let&apos;s turn it into a reliable system that fits your budget.
            </p>
          </div>

          <div style={styles.ctaActions}>
            <button
              type="button"
              style={styles.primaryBtn}
              onClick={onContactClick}
            >
              Start a Conversation
            </button>
            <button
              type="button"
              style={styles.secondaryBtn}
              onClick={onExploreServices}
            >
              View Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Vision;