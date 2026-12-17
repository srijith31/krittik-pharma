import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { EASE_LUXURY } from './MotionPrimitives';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  { label: 'Products', to: '/products' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/#contact' },
];

export function KrittikLogo({ light = false }) {
  return (
    <Link
      to="/"
      className="brand-mark"
      aria-label="Krittik Pharma Private Limited Home"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <img
        src={light ? '/images/krittik-logo-hero.png' : '/images/krittik-logo-trimmed.png'}
        alt="Krittik Pharma Private Limited"
        style={{
          height: '52px',
          width: 'auto',
          objectFit: 'contain',
          display: 'block',
          filter: light
            ? 'contrast(1.06) drop-shadow(0 2px 8px rgba(0, 0, 0, 0.28))'
            : 'contrast(1.06)',
          transition: 'opacity 0.25s ease',
        }}
      />
    </Link>
  );
}

export function FloatingHeader({ theme = 'light', toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const hasDarkHero = location.pathname === '/services';
  const hasLightHero = location.pathname === '/' || location.pathname === '/about-us';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  const useSolidHeader = scrolled || (!hasDarkHero && !hasLightHero);
  const headerToneClass = useSolidHeader
    ? 'scrolled'
    : hasDarkHero
      ? 'over-hero'
      : 'over-light-hero';

  const handleNavClick = (e, item) => {
    if (item.to === '/#contact') {
      e.preventDefault();
      setDrawerOpen(false);
      if (location.pathname !== '/') {
        navigate('/#contact');
      } else {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className={`floating-header ${headerToneClass}`}>
        <div className="container">
          <div className="header-contact-bar">
            <a href="mailto:sales@krittikpharma.com" className="header-contact-link">
              sales@krittikpharma.com
            </a>
            <span className="header-contact-sep" aria-hidden="true">
              |
            </span>
            <a href="tel:+919502913132" className="header-contact-link">
              +91 9502913132
            </a>
            <span className="header-contact-sep" aria-hidden="true">
              |
            </span>
            <a
              href="https://www.linkedin.com/company/krittik-pharma"
              target="_blank"
              rel="noreferrer"
              className="header-contact-link header-linkedin-link"
              aria-label="Krittik Pharma on LinkedIn"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              <span>LinkedIn</span>
            </a>
          </div>
          <div className="header-row">
          <KrittikLogo light={(!useSolidHeader && hasDarkHero) || theme === 'dark'} />

          <nav className="desktop-nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) =>
              item.to === '/#contact' ? (
                <a
                  key={item.label}
                  href="/#contact"
                  className="nav-item-link"
                  onClick={(e) => handleNavClick(e, item)}
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.label}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `nav-item-link ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    if (item.to === '/' && location.pathname === '/') {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                >
                  {item.label}
                </NavLink>
              )
            )}
            {toggleTheme && (
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
                <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
              </button>
            )}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {toggleTheme && (
              <button
                type="button"
                className="theme-toggle-btn mobile-only-theme"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              >
                <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
              </button>
            )}
            <button
              type="button"
              className="mobile-toggle-btn"
              aria-label="Open menu"
              onClick={() => setDrawerOpen(true)}
            >
              Menu
            </button>
          </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: EASE_LUXURY }}
          >
            <button
              type="button"
              className="mobile-drawer-close"
              onClick={() => setDrawerOpen(false)}
            >
              Close
            </button>
            <motion.nav
              className="mobile-drawer-links"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
              }}
            >
              {NAV_ITEMS.map((item) => (
                <motion.div
                  key={item.label}
                  variants={{
                    hidden: { opacity: 0, y: 18 },
                    visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_LUXURY } },
                  }}
                >
                  {item.to === '/#contact' ? (
                    <a
                      href="/#contact"
                      className="mobile-drawer-link"
                      onClick={(e) => handleNavClick(e, item)}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.to}
                      className="mobile-drawer-link"
                      onClick={() => {
                        setDrawerOpen(false);
                        if (item.to === '/' && location.pathname === '/') {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                    >
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function LuxuryFooter() {
  return (
    <footer className="luxury-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <KrittikLogo light />
            <p
              style={{
                marginTop: '18px',
                fontSize: '14px',
                color: 'rgba(247, 244, 237, 0.72)',
                maxWidth: '320px',
                lineHeight: 1.7,
              }}
            >
              Delivering trusted pharmaceutical sourcing, trading, manufacturing coordination, and
              global supply solutions across APIs, intermediates, specialty chemicals, and pellets.
            </p>
          </div>

          <div>
            <div className="footer-col-title">Navigation</div>
            <div className="footer-links-list">
              <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Home
              </Link>
              <Link to="/about-us">About Us</Link>
              <Link to="/products">Products</Link>
              <Link to="/services">Services</Link>
              <Link to="/#contact">Contact</Link>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Portfolio &amp; Services</div>
            <div className="footer-links-list">
              <Link to="/apis-1">Active Pharmaceutical Ingredients</Link>
              <Link to="/intermediates">Intermediates &amp; Specialty Chemicals</Link>
              <Link to="/pellets">Pellets &amp; Combinations</Link>
              <Link to="/services">Contract Manufacturing</Link>
              <Link to="/services">Export, Import &amp; P-to-P</Link>
            </div>
          </div>

          <div>
            <div className="footer-col-title">Contact</div>
            <div className="footer-links-list">
              <a href="mailto:sales@krittikpharma.com">sales@krittikpharma.com</a>
              <a href="tel:+919502913132">+91 9502913132</a>
              <a
                href="https://www.linkedin.com/company/krittik-pharma"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <span style={{ color: 'rgba(247, 244, 237, 0.68)', lineHeight: 1.6 }}>
                205, 2nd floor, Bhanu enclave, Near ESI Metro Station, Erragadda, Hyderabad,
                Telangana, 500038
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            Copyright &copy; 2026 Krittik Pharma - All Rights Reserved. &middot; Developed by Mendwave
            Technologies
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <a
              href="https://www.linkedin.com/company/krittik-pharma"
              target="_blank"
              rel="noreferrer"
              className="footer-social-btn"
              aria-label="Krittik Pharma on LinkedIn"
            >
              in
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children, theme = 'light', toggleTheme }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <FloatingHeader theme={theme} toggleTheme={toggleTheme} />
      <main style={{ flex: 1 }}>{children}</main>
      <LuxuryFooter />
    </div>
  );
}
