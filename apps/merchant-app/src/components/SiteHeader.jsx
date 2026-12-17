import { Link } from 'react-router-dom';
import logoMark from '../assets/atrio-logo-mark.svg';
import sunIcon from '../assets/sun-icon.svg';

const NAV_LINKS = [
  'Features',
  'Storefronts',
  'How it works',
  'Pricing',
  'Help',
  'About',
];

// Top navigation bar from the Figma Auth screens design.
export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="site-logo" to="/login" aria-label="Atrio home">
          <img src={logoMark} alt="" width="32" height="26" />
          <span>Atrio</span>
        </Link>
        <nav className="site-nav" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase().replaceAll(' ', '-')}`}>
              {link}
            </a>
          ))}
        </nav>
        <div className="site-header-actions">
          <button
            type="button"
            className="site-theme-toggle"
            aria-label="Toggle theme"
          >
            <img src={sunIcon} alt="" width="18" height="18" />
          </button>
          <Link className="site-login-link" to="/login">
            Log in
          </Link>
          <Link className="site-get-started" to="/register">
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
