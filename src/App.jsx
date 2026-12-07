import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';

const THEME = {
  green: '#1b4d2e',
  greenSoft: 'rgba(27, 77, 46, 0.08)',
  black: '#111111',
  muted: '#444444',
  white: '#ffffff',
  surface: '#f8faf8',
  border: 'rgba(17, 17, 17, 0.12)',
};

function App() {
  const [activePage, setActivePage] = useState('home');

  const styles = {
    page: {
      minHeight: '100vh',
      width: '100%',
      backgroundColor: THEME.white,
      color: THEME.black,
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    main: {
      maxWidth: '980px',
      margin: '0 auto',
      padding: '48px 24px 72px',
    },
    sectionCard: {
      backgroundColor: THEME.surface,
      border: `1.5px solid ${THEME.border}`,
      borderRadius: '24px',
      padding: '36px',
    },
    heading: {
      margin: '0 0 12px',
      fontSize: '2rem',
      color: THEME.black,
    },
    paragraph: {
      margin: 0,
      fontSize: '1.05rem',
      lineHeight: 1.65,
      color: THEME.muted,
    },
  };

  return (
    <div style={styles.page}>
      <Header activePage={activePage} onNavigate={setActivePage} />

      {activePage === 'home' ? (
        <Hero
          onExploreServices={() => setActivePage('services')}
          onContactClick={() => setActivePage('contact')}
        />
      ) : (
        <main style={styles.main}>
          {activePage === 'about' && (
            <section id="about" style={styles.sectionCard}>
              <h1 style={styles.heading}>About VFO_DEV</h1>
              <p style={styles.paragraph}>
                We build practical web applications, business tools, and digital systems.
              </p>
            </section>
          )}

          {activePage === 'services' && (
            <section id="services" style={styles.sectionCard}>
              <h1 style={styles.heading}>Services</h1>
              <p style={styles.paragraph}>
                Affordable web development systems, business workflows, and custom integrations.
              </p>
            </section>
          )}

          {activePage === 'vision' && (
            <section id="vision" style={styles.sectionCard}>
              <h1 style={styles.heading}>Vision</h1>
              <p style={styles.paragraph}>
                Reliable, accessible software systems engineered to scale with real teams.
              </p>
            </section>
          )}

          {activePage === 'contact' && (
            <section id="contact" style={styles.sectionCard}>
              <h1 style={styles.heading}>Contact</h1>
              <p style={styles.paragraph}>
                Reach out to discuss your website or system requirements.
              </p>
            </section>
          )}
        </main>
      )}
    </div>
  );
}

export default App;