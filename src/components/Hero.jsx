import { useEffect, useState } from 'react';

const VIDEO_SOURCES = [
  'https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-screen-close-up-1728-large.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-man-working-on-his-laptop-308-large.mp4',
];

const EYEBROW_TEXT = 'Freelance Software Development & Digital Systems';

const HERO_THEME = {
  green: '#1b4d2e',
  greenBlur: 'rgba(27, 77, 46, 0.56)',
  greenSoft: 'rgba(27, 77, 46, 0.34)',
  black: '#111111',
  white: '#ffffff',
  softWhite: 'rgba(255, 255, 255, 0.9)',
};

function Hero({
  videoSrc,
  onExploreServices,
  onContactClick,
}) {
  const sources = videoSrc ? [videoSrc, ...VIDEO_SOURCES] : VIDEO_SOURCES;
  const [typedEyebrow, setTypedEyebrow] = useState('');
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const delay =
      !deleting && charIndex === EYEBROW_TEXT.length
        ? 1800
        : deleting && charIndex === 0
          ? 500
          : deleting
            ? 35
            : 75;

    const timer = setTimeout(() => {
      if (!deleting) {
        if (charIndex < EYEBROW_TEXT.length) {
          const next = charIndex + 1;
          setTypedEyebrow(EYEBROW_TEXT.slice(0, next));
          setCharIndex(next);
        } else {
          setDeleting(true);
        }
      } else if (charIndex > 0) {
        const next = charIndex - 1;
        setTypedEyebrow(EYEBROW_TEXT.slice(0, next));
        setCharIndex(next);
      } else {
        setDeleting(false);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [charIndex, deleting]);

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => clearInterval(cursorTimer);
  }, []);

  const styles = {
    heroSection: {
      position: 'relative',
      width: '100%',
      minHeight: '100vh',
      marginTop: '-110px', // Completely laps up behind the top edge & floating island navbar
      paddingTop: '140px',
      paddingBottom: '80px',
      paddingLeft: '24px',
      paddingRight: '24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      backgroundColor: HERO_THEME.green,
      boxSizing: 'border-box',
    },
    video: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      zIndex: 0,
      filter: 'brightness(0.75) contrast(1.08)',
    },
    partialGreenBlur: {
      position: 'absolute',
      inset: 0,
      zIndex: 1,
      pointerEvents: 'none',
      background: `
        radial-gradient(circle at 20% 25%, ${HERO_THEME.greenBlur} 0%, ${HERO_THEME.greenSoft} 45%, rgba(17, 17, 17, 0.72) 100%),
        linear-gradient(135deg, rgba(27, 77, 46, 0.65) 0%, rgba(27, 77, 46, 0.22) 55%, rgba(17, 17, 17, 0.78) 100%)
      `,
      backdropFilter: 'blur(8px)',
      WebkitBackdropFilter: 'blur(8px)',
    },
    content: {
      position: 'relative',
      zIndex: 2,
      width: '100%',
      maxWidth: '980px',
      margin: '0 auto',
      textAlign: 'left',
      color: HERO_THEME.white,
    },
    eyebrow: {
      display: 'block',
      color: HERO_THEME.softWhite,
      fontSize: '1.12rem',
      fontWeight: 600,
      letterSpacing: '0.06em',
      minHeight: '1.5em',
      marginBottom: '16px',
    },
    cursor: {
      display: 'inline-block',
      marginLeft: '2px',
      fontWeight: 400,
      opacity: showCursor ? 1 : 0,
    },
    brandTitle: {
      margin: '0 0 14px',
      fontSize: 'clamp(3.4rem, 9.5vw, 6.4rem)',
      fontWeight: 800,
      lineHeight: 0.98,
      letterSpacing: '-0.03em',
      color: HERO_THEME.white,
      textShadow: '0 10px 30px rgba(0, 0, 0, 0.4)',
    },
    subtitle: {
      margin: '0 0 30px',
      maxWidth: '740px',
      fontSize: 'clamp(1.4rem, 3.2vw, 2.3rem)',
      fontWeight: 600,
      lineHeight: 1.2,
      color: HERO_THEME.softWhite,
    },
    actions: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '14px',
      alignItems: 'center',
    },
    primaryBtn: {
      backgroundColor: HERO_THEME.white,
      color: HERO_THEME.green,
      border: `2px solid ${HERO_THEME.white}`,
      borderRadius: '999px',
      padding: '13px 26px',
      fontSize: '0.98rem',
      fontWeight: 700,
      cursor: 'pointer',
    },
    secondaryBtn: {
      backgroundColor: 'rgba(17, 17, 17, 0.58)',
      color: HERO_THEME.white,
      border: '1.5px solid rgba(255, 255, 255, 0.45)',
      borderRadius: '999px',
      padding: '13px 26px',
      fontSize: '0.98rem',
      fontWeight: 600,
      cursor: 'pointer',
    },
  };

  return (
    <section id="home" style={styles.heroSection} aria-label="VFO_DEV Hero">
      <video
        style={styles.video}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        {sources.map((src) => (
          <source key={src} src={src} type="video/mp4" />
        ))}
      </video>

      <div style={styles.partialGreenBlur} />

      <div style={styles.content}>
        <span style={styles.eyebrow}>
          {typedEyebrow}
          <span style={styles.cursor} aria-hidden="true">|</span>
        </span>
        <h1 style={styles.brandTitle}>VFO_DEV</h1>
        <p style={styles.subtitle}>Affordable web development systems</p>

        <div style={styles.actions}>
          <button
            type="button"
            style={styles.primaryBtn}
            onClick={onExploreServices}
          >
            Explore Services
          </button>
          <button
            type="button"
            style={styles.secondaryBtn}
            onClick={onContactClick}
          >
            Start a Project
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;