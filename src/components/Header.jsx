import { useEffect, useState } from 'react';

const LOGO_SRC = '/VFO_Org_Logo.jfif';

const COLORS = {
  green: '#1b4d2e',
  greenSoft: 'rgba(27, 77, 46, 0.1)',
  black: '#111111',
  white: '#ffffff',
  border: 'rgba(17, 17, 17, 0.12)',
};

function Header({ activePage = 'home', onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'vision', label: 'Our Vision', href: '#vision' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  const handleSelect = (e, id) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(id);
    }
    setMenuOpen(false);
  };

 const styles = {
    wrapper: {
      position: 'sticky',
      top: '18px',
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'center',
      padding: '0 20px',
    },
    nav: {
      width: '100%',
      maxWidth: '1160px',
      backgroundColor: COLORS.white,
      border: `1.5px solid ${COLORS.border}`,
      borderRadius: isMobile ? '28px' : '999px',
      padding: isMobile ? '10px 18px' : '8px 24px 8px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: isMobile ? 'wrap' : 'nowrap',
      gap: isMobile ? '10px' : '28px',
      boxShadow: '0 12px 30px rgba(17, 17, 17, 0.08)',
    },
    brand: {
      display: 'flex',
      alignItems: 'center',
      textDecoration: 'none',
      flexShrink: 0,
    },
    logo: {
      height: '70px',
      width: '70px',
      aspectRatio: '1 / 1',
      objectFit: 'contain',
      display: 'block',
    },
    toggle: {
      display: isMobile ? 'flex' : 'none',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '5px',
      width: '40px',
      height: '40px',
      backgroundColor: 'transparent',
      border: `1px solid ${COLORS.border}`,
      borderRadius: '50%',
      cursor: 'pointer',
      padding: 0,
    },
    toggleBar: {
      display: 'block',
      width: '18px',
      height: '2px',
      backgroundColor: COLORS.black,
    },
    linksList: {
      listStyle: 'none',
      margin: 0,
      padding: isMobile ? '8px 0 4px' : 0,
      display: isMobile ? (menuOpen ? 'flex' : 'none') : 'flex',
      width: isMobile ? '100%' : 'auto',
      flexDirection: isMobile ? 'column' : 'row',
      alignItems: isMobile ? 'stretch' : 'center',
      gap: isMobile ? '6px' : '14px',
    },
  };

  const getLinkStyle = (id) => {
    const isActive = activePage === id;
    const isHovered = hoveredId === id;

    let backgroundColor = 'transparent';
    let color = COLORS.black;

    if (isActive) {
      backgroundColor = COLORS.green;
      color = COLORS.white;
    } else if (isHovered) {
      backgroundColor = COLORS.greenSoft;
      color = COLORS.green;
    }

    return {
      display: isMobile ? 'block' : 'inline-block',
      textAlign: isMobile ? 'center' : 'left',
      padding: '9px 16px',
      borderRadius: isMobile ? '14px' : '999px',
      textDecoration: 'none',
      fontSize: '0.92rem',
      fontWeight: 600,
      backgroundColor,
      color,
      transition: 'background-color 0.2s ease, color 0.2s ease',
    };
  };

  return (
    <div style={styles.wrapper}>
      <nav style={styles.nav} aria-label="Main navigation">
        <a
          href="#home"
          style={styles.brand}
          onClick={(e) => handleSelect(e, 'home')}
        >
          <img src={LOGO_SRC} alt="VFO_DEV Logo" style={styles.logo} />
        </a>

        <button
          type="button"
          style={styles.toggle}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span style={styles.toggleBar} />
          <span style={styles.toggleBar} />
          <span style={styles.toggleBar} />
        </button>

        <ul style={styles.linksList}>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                style={getLinkStyle(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={(e) => handleSelect(e, item.id)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default Header;