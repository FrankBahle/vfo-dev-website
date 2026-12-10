
import { CONTACT_DETAILS } from '../config/contactDetails';

const FOOTER_THEME = {
  green: '#1b4d2e',
  black: '#111111',
  white: '#ffffff',
  mutedWhite: 'rgba(255, 255, 255, 0.78)',
  subtleBorder: 'rgba(255, 255, 255, 0.14)',
  greenBadge: 'rgba(27, 77, 46, 0.42)',
};

const NAV_LINKS = [
  { label: 'Homepage', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Vision', id: 'vision' },
  { label: 'Contact', id: 'contact' },
];

function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  const styles = {
    footer: {
      width: '100%',
      backgroundColor: FOOTER_THEME.black,
      color: FOOTER_THEME.white,
      borderTop: `3px solid ${FOOTER_THEME.green}`,
      padding: '28px 24px 16px',
      boxSizing: 'border-box',
    },
    container: {
      width: '100%',
      maxWidth: '1160px',
      margin: '0 auto',
    },
    topGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '24px',
      paddingBottom: '20px',
      borderBottom: `1px solid ${FOOTER_THEME.subtleBorder}`,
    },
    brandCol: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      gap: '8px',
    },
    brandRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
    },
    logoWrapper: {
      width: '40px',
      height: '40px',
      borderRadius: '10px',
      backgroundColor: FOOTER_THEME.white,
      padding: '3px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    logo: {
      width: '100%',
      height: '100%',
      aspectRatio: '1 / 1',
      objectFit: 'contain',
      display: 'block',
    },
    brandName: {
      margin: 0,
      fontSize: '1.15rem',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      color: FOOTER_THEME.white,
    },
    tagline: {
      margin: 0,
      fontSize: '0.86rem',
      lineHeight: 1.45,
      color: FOOTER_THEME.mutedWhite,
      maxWidth: '300px',
    },
    visionBox: {
      marginTop: '2px',
      padding: '8px 10px',
      borderRadius: '8px',
      backgroundColor: FOOTER_THEME.greenBadge,
      borderLeft: `3px solid ${FOOTER_THEME.green}`,
    },
    visionText: {
      margin: 0,
      fontSize: '0.82rem',
      lineHeight: 1.4,
      color: FOOTER_THEME.mutedWhite,
    },
    colTitle: {
      margin: '0 0 10px',
      fontSize: '0.78rem',
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      color: FOOTER_THEME.white,
    },
    navList: {
      listStyle: 'none',
      margin: 0,
      padding: 0,
      display: 'grid',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: '6px 12px',
    },
    navBtn: {
      background: 'none',
      border: 'none',
      padding: 0,
      color: FOOTER_THEME.mutedWhite,
      fontSize: '0.88rem',
      fontWeight: 500,
      cursor: 'pointer',
      textAlign: 'left',
    },
    contactList: {
      display: 'flex',
      flexDirection: 'column',
      gap: '6px',
    },
    contactLink: {
      color: FOOTER_THEME.mutedWhite,
      textDecoration: 'none',
      fontSize: '0.88rem',
      fontWeight: 500,
      wordBreak: 'break-word',
    },
    bottomBar: {
      paddingTop: '14px',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '8px',
      fontSize: '0.8rem',
      color: 'rgba(255, 255, 255, 0.58)',
    },
  };

  const handleNavClick = (page) => {
    if (onNavigate) {
      onNavigate(page);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={styles.footer} aria-label="VFO_DEV Footer">
      <div style={styles.container}>
        <div style={styles.topGrid}>

          {/* Brand & Vision Column */}

          <div style={styles.brandCol}>
            <div style={styles.brandRow}>
              <div style={styles.logoWrapper}>
                <img
                  src="/VFO_Org_Logo.jfif"
                  alt="VFO_DEV Logo"
                  style={styles.logo}
                />
              </div>

              <h2 style={styles.brandName}>VFO_DEV</h2>
            </div>

            <p style={styles.tagline}>
              Affordable web development systems for businesses and startups.
            </p>

            <div style={styles.visionBox}>
              <p style={styles.visionText}>
                <strong style={{ color: FOOTER_THEME.white }}>
                  Vision:
                </strong>{' '}
                Reliable, modern digital systems accessible to every team.
              </p>
            </div>
          </div>

          {/* Navigation Column */}

          <div>
            <h3 style={styles.colTitle}>Navigation</h3>

            <ul style={styles.navList}>
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    style={styles.navBtn}
                    onClick={() => handleNavClick(item.id)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}

          <div>
            <h3 style={styles.colTitle}>Get in Touch</h3>

            <div style={styles.contactList}>

              <a
                href={`mailto:${CONTACT_DETAILS.email}`}
                style={styles.contactLink}
              >
                {CONTACT_DETAILS.email}
              </a>

              <a
                href={`tel:${CONTACT_DETAILS.primaryPhone}`}
                style={styles.contactLink}
              >
                {CONTACT_DETAILS.primaryPhone}
              </a>

              <a
                href={`tel:${CONTACT_DETAILS.alternativePhone}`}
                style={styles.contactLink}
              >
                {CONTACT_DETAILS.alternativePhone}
              </a>

              <a
                href={`https://wa.me/${CONTACT_DETAILS.whatsapp.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.contactLink}
              >
                Chat on WhatsApp
              </a>

            </div>
          </div>

        </div>

        <div style={styles.bottomBar}>
          <span>&copy; {currentYear} VFO_DEV. All rights reserved.</span>
          <button
            type="button"
            style={{
              ...styles.navBtn,
              fontSize: '0.8rem',
              textDecoration: 'underline',
            }}
            onClick={() => handleNavClick('privacy')}
          >
            Privacy Policy
          </button>

          <span>Freelance Engineering &amp; Digital Systems</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
