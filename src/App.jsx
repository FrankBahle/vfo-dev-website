
import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Vision from './components/Vision';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PrivacyPolicy from './components/PrivacyPolicy';
import Services from './components/Services';
import About from './components/About';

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
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: THEME.white,
      color: THEME.black,
      fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    contentWrap: {
      flex: 1,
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
      <Header
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <div style={styles.contentWrap}>
        {activePage === 'home' ? (
          <Hero
            onExploreServices={() => setActivePage('services')}
            onContactClick={() => setActivePage('contact')}
          />
        ) : activePage === 'vision' ? (
          <Vision
            onContactClick={() => setActivePage('contact')}
            onExploreServices={() => setActivePage('services')}
          />
        ) : activePage === 'contact' ? (
          <Contact
            onPrivacyClick={() => setActivePage('privacy')}
          />
        ) : activePage === 'privacy' ? (
          <PrivacyPolicy
            onContactClick={() => {
              setActivePage('contact');
              window.scrollTo(0, 0);
            }}
          />
        ) : activePage === 'services' ? (
          <Services
            onContactClick={() => {
              setActivePage('contact');
              window.scrollTo(0, 0);
            }}
          />
        ) : activePage === 'about' ? (
          <About
            onExploreServices={() => {
              setActivePage('services');
              window.scrollTo(0, 0);
            }}
            onDiscoverVision={() => {
              setActivePage('vision');
              window.scrollTo(0, 0);
            }}
            onContactClick={() => {
              setActivePage('contact');
              window.scrollTo(0, 0);
            }}
          />
        ) : (
          <main style={styles.main} />
        )}
      </div>

      <Footer onNavigate={(page) => setActivePage(page)} />
    </div>
  );
}

export default App;
