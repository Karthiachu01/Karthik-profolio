import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { useLenis } from '../context/LenisContext';

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef(null);
  const location = useLocation();
  const { scrollTo } = useLenis();

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleBrandClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault();
      scrollTo('#top');
    }
  };

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`} id="siteHeader">
        <div className="header-inner">
          <Link
            to="/"
            onClick={handleBrandClick}
            className="brand"
            aria-label={`${PROFILE.name} — ${PROFILE.role}`}
          >
            <span className="brand-name">{PROFILE.name}</span>
          </Link>

          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            id="menuToggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="navDrawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="menu-text">Menu</span>
            <span className="menu-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div
        className={`nav-backdrop${menuOpen ? ' open' : ''}`}
        id="navBackdrop"
        aria-hidden={!menuOpen}
        onClick={() => setMenuOpen(false)}
      />

      <nav
        className={`nav-drawer${menuOpen ? ' open' : ''}`}
        id="navDrawer"
        aria-label="Main navigation"
        aria-hidden={!menuOpen}
      >
        <span className="drawer-eyebrow">MENU</span>
        <ul className="drawer-links" id="drawerLinks">
          {NAV_LINKS.map((item) => {
            const isCurrent = location.pathname === item.to;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={isCurrent ? 'is-current' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="txt">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
