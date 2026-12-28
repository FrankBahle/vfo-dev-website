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

const STORAGE_KEY = 'vfo_dev_active_page';
const VALID_PAGES = ['home', 'about', 'services', 'vision', 'contact', 'privacy'];

function App() {
  const [activePage, setActivePage] = useState(() => {
    if (typeof window === 'undefined') return 'home';
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      return VALID_PAGES.includes(saved) ? saved : 'home';
    } catch {
      return 'home';
    }
  });

  const handleNavigate = (page, scrollToTop = false) => {
    const nextPage = VALID_PAGES.includes(page) ? page : 'home';
    setActivePage(nextPage);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, nextPage);
    } catch {
      // Ignore storage quota/privacy mode errors
    }
    if (scrollToTop) {
      window.scrollTo(0, 0);
    }
  };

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
        onNavigate={(page) => handleNavigate(page)}
      />

      <div style={styles.contentWrap}>
        {activePage === 'home' ? (
          <Hero
            onExploreServices={() => handleNavigate('services')}
            onContactClick={() => handleNavigate('contact')}
          />
        ) : activePage === 'vision' ? (
          <Vision
            onContactClick={() => handleNavigate('contact')}
            onExploreServices={() => handleNavigate('services')}
          />
        ) : activePage === 'contact' ? (
          <Contact
            onPrivacyClick={() => handleNavigate('privacy')}
          />
        ) : activePage === 'privacy' ? (
          <PrivacyPolicy
            onContactClick={() => handleNavigate('contact', true)}
          />
        ) : activePage === 'services' ? (
          <Services
            onContactClick={() => handleNavigate('contact', true)}
          />
        ) : activePage === 'about' ? (
          <About
            onExploreServices={() => handleNavigate('services', true)}
            onDiscoverVision={() => handleNavigate('vision', true)}
            onContactClick={() => handleNavigate('contact', true)}
          />
        ) : (
          <main style={styles.main} />
        )}
      </div>

      <Footer onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}

export default App;