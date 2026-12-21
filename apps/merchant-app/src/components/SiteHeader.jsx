import { useState } from 'react';
import { Link } from 'react-router-dom';
import logoMark from '../assets/atrio-logo-mark.svg';
import sunIcon from '../assets/sun-icon.svg';
import moonIcon from '../assets/moon-icon.svg';

const NAV_LINKS = [
  'Features',
  'Storefronts',
  'How it works',
  'Pricing',
  'Help',
  'About',
];

// Top navigation bar from the Figma Auth screens design.
export default function SiteHeader({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="site-logo" to="/login" aria-label="Atrio home">
          <img src={logoMark} alt="" width="32" height="26" />
          <span>Atrio</span>
        </Link>
        <nav
          className={`site-nav${menuOpen ? ' site-nav-open' : ''}`}
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replaceAll(' ', '-')}`}
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </nav>
        <div className="site-header-actions">
          <button
            type="button"
            className="site-theme-toggle"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            aria-pressed={theme === 'dark'}
          >
            <img
              key={theme}
              className="site-theme-icon"
              src={theme === 'dark' ? moonIcon : sunIcon}
              alt=""
              width="18"
              height="18"
            />
          </button>
          <Link className="site-login-link" to="/login">
            Log in
          </Link>
          <Link className="site-get-started" to="/register">
            Get started
          </Link>
          <button
            type="button"
            className="site-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  );
}
