import { Link } from 'react-router-dom';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';
import { useLenis } from '../context/LenisContext';

export default function Footer() {
  const { scrollTo } = useLenis();

  const handleBackToTop = (e) => {
    e.preventDefault();
    const topEl = document.querySelector('#top');
    if (topEl) scrollTo(topEl);
    else scrollTo(0);
  };

  return (
    <footer>
      <div className="container">
        <div className="foot-inner">
          <div>
            © 2025 · Designed &amp; built by <strong>{PROFILE.name}</strong> · Coimbatore, Tamil Nadu
          </div>

          <nav className="foot-nav" aria-label="Footer navigation">
            {NAV_LINKS.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>

          <a href="#top" className="to-top" onClick={handleBackToTop}>
            ↑ Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
