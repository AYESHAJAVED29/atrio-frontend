import { useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import LanguageDots from './LanguageDots.jsx';
import sunIcon from '../assets/sun-icon.svg';
import moonIcon from '../assets/moon-icon.svg';

const NAV_LINKS = [
  { label: 'Features', to: '/#features' },
  { label: 'Storefronts', to: '/#storefronts' },
  { label: 'How it works', to: '/#how-it-works' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Help', to: '/help' },
  { label: 'About', to: '/about' },
];

// Top navigation bar from the Figma Auth screens design.
export default function SiteHeader({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="site-logo" to="/" aria-label="Atrio home">
          <Logo />
        </Link>
        <nav
          className={`site-nav${menuOpen ? ' site-nav-open' : ''}`}
          aria-label="Primary"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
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
          <LanguageDots />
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
