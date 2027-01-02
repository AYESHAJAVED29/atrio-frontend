import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAccessToken, getRefreshToken, logout } from '../services/api.js';
import Logo from './Logo.jsx';
import useLanguage from '../i18n/useLanguage.js';
import LanguageDots from './LanguageDots.jsx';
import sunIcon from '../assets/sun-icon.svg';
import moonIcon from '../assets/moon-icon.svg';

// Shown as designed, but not links: these pages are not part of Sprint 1.
const NAV_LABELS = ['Features', 'Storefronts', 'How it works', 'Pricing', 'Help', 'About'];

// Top navigation bar from the Figma Auth screens design.
export default function SiteHeader({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { t, dir } = useLanguage();
  const signedIn = Boolean(getAccessToken() || getRefreshToken());

  async function onLogout() {
    await logout();
    navigate('/login', { replace: true });
  }

  return (
    <header className="site-header" dir={dir}>
      <div className="site-header-inner">
        <Link className="site-logo" to="/" aria-label="Atrio home">
          <Logo />
        </Link>
        <nav
          className={`site-nav${menuOpen ? ' site-nav-open' : ''}`}
          aria-label="Primary"
        >
          {NAV_LABELS.map((label) => (
            <span key={label} aria-disabled="true">
              {t(label)}
            </span>
          ))}
          {/* Phones: the account actions live in the menu, as designed. */}
          <div className="site-nav-actions">
            {signedIn ? (
              <>
                <Link className="site-menu-secondary" to="/dashboard" onClick={() => setMenuOpen(false)}>
                  {t('Dashboard')}
                </Link>
                <button type="button" className="site-menu-primary" onClick={onLogout}>
                  {t('Log out')}
                </button>
              </>
            ) : (
              <>
                <Link className="site-menu-secondary" to="/login" onClick={() => setMenuOpen(false)}>
                  {t('Log in')}
                </Link>
                <Link className="site-menu-primary" to="/register" onClick={() => setMenuOpen(false)}>
                  {t('Get started')}
                </Link>
              </>
            )}
          </div>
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
          {signedIn ? (
            <>
              <Link className="site-login-link" to="/dashboard">
                {t('Dashboard')}
              </Link>
              <button type="button" className="site-get-started site-signout" onClick={onLogout}>
                {t('Log out')}
              </button>
            </>
          ) : (
            <>
              <Link className="site-login-link" to="/login">
                {t('Log in')}
              </Link>
              <Link className="site-get-started" to="/register">
                {t('Get started')}
              </Link>
            </>
          )}
          <LanguageDots />
          <button
            type="button"
            className={`site-menu-toggle${menuOpen ? ' is-open' : ''}`}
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
