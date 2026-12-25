import { useState } from 'react';
import useTheme from '../hooks/useTheme.js';
import { Link } from 'react-router-dom';
import AuthBrandPanel from '../components/AuthBrandPanel.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import './AuthPages.css';

// S1-35 / RA-07 (AAECSB-17): active sessions list — review devices signed in
// to the merchant account and revoke sessions that are not recognised.
// Preview data until the sessions API is wired; revoke actions update local
// state only.
const INITIAL_SESSIONS = [
  {
    id: 'current',
    device: 'Windows PC',
    browser: 'Chrome 131 · Windows 11',
    location: 'Lahore, Pakistan',
    lastActive: 'Active now',
    current: true,
    icon: 'desktop',
  },
  {
    id: 'iphone',
    device: 'iPhone 15',
    browser: 'Safari · iOS 18',
    location: 'Lahore, Pakistan',
    lastActive: '2 hours ago',
    current: false,
    icon: 'phone',
  },
  {
    id: 'macbook',
    device: 'MacBook Air',
    browser: 'Chrome 131 · macOS',
    location: 'Karachi, Pakistan',
    lastActive: 'Yesterday, 9:42 PM',
    current: false,
    icon: 'laptop',
  },
  {
    id: 'android',
    device: 'Android Phone',
    browser: 'Chrome · Android 14',
    location: 'Islamabad, Pakistan',
    lastActive: '3 days ago',
    current: false,
    icon: 'phone',
  },
];

function DeviceIcon({ type }) {
  if (type === 'phone') {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" />
      </svg>
    );
  }
  if (type === 'laptop') {
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="4.5" width="14" height="11" rx="1.5" />
        <path d="M2.5 19.5h19l-1.8-3h-15.4z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <line x1="9" y1="20" x2="15" y2="20" />
      <line x1="12" y1="16" x2="12" y2="20" />
    </svg>
  );
}

export default function ActiveSessionsPage() {
  const [sessions, setSessions] = useState(INITIAL_SESSIONS);
  const [confirm, setConfirm] = useState(null); // { type: 'revoke'|'all', session? }
  const [notice, setNotice] = useState('');
  const { theme, toggleTheme } = useTheme();

  const others = sessions.filter((s) => !s.current);

  function doRevoke(session) {
    setSessions((prev) => prev.filter((s) => s.id !== session.id));
    setNotice(`${session.device} has been signed out.`);
    setConfirm(null);
  }

  function doLogoutAll() {
    setSessions((prev) => prev.filter((s) => s.current));
    setNotice('All other devices have been signed out.');
    setConfirm(null);
  }

  return (
    <div className="auth-page sessions-page" data-theme={theme}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="auth-main">
        <div className="auth-card">
          <section className="auth-form-panel">
            <Link className="auth-back-link" to="/login">
              ‹ Back to login
            </Link>
            <p className="auth-eyebrow">ACCOUNT SECURITY</p>
            <h1 className="auth-title">Active sessions</h1>
            <p className="auth-subtitle">
              These devices are currently signed in to your Atrio store.
              Revoke any session you don&apos;t recognise.
            </p>

            {notice && (
              <p className="auth-success sessions-notice" role="status">
                {notice}
              </p>
            )}

            <ul className="sessions-list">
              {sessions.map((session) => (
                <li
                  key={session.id}
                  className={`session-item${session.current ? ' is-current' : ''}`}
                >
                  <span className="session-icon">
                    <DeviceIcon type={session.icon} />
                  </span>
                  <div className="session-meta">
                    <p className="session-device">
                      {session.device}
                      {session.current && (
                        <span className="session-pill">THIS DEVICE</span>
                      )}
                    </p>
                    <p className="session-detail">{session.browser}</p>
                    <p className="session-detail">
                      {session.location} · {session.lastActive}
                    </p>
                  </div>
                  {!session.current && (
                    <button
                      type="button"
                      className="session-revoke"
                      onClick={() => setConfirm({ type: 'revoke', session })}
                    >
                      Revoke
                    </button>
                  )}
                </li>
              ))}
            </ul>

            {others.length === 0 && (
              <div className="sessions-empty">
                <p className="sessions-empty-title">No other active sessions</p>
                <p>
                  Only this device is signed in to your store right now.
                </p>
              </div>
            )}

            {others.length > 0 && (
              <button
                type="button"
                className="auth-submit sessions-logout-all"
                onClick={() => setConfirm({ type: 'all' })}
              >
                Log out all other devices
              </button>
            )}

            <div className="auth-info-box sessions-info-box">
              <span className="forgot-info-icon" aria-hidden="true">
                i
              </span>
              <p>
                <strong>Don&apos;t recognise a device?</strong> Revoke its
                session and change your password straight away to keep your
                storefront secure.
              </p>
            </div>

            <p className="auth-footer">
              Need help? <a href="mailto:support@atrio.pk">support@atrio.pk</a>
            </p>
          </section>
          <AuthBrandPanel variant="secure" />
        </div>
      </main>
      <SiteFooter />

      {confirm && (
        <div
          className="sessions-modal-backdrop"
          role="presentation"
          onClick={() => setConfirm(null)}
        >
          <div
            className="sessions-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sessions-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="sessions-modal-title">
              {confirm.type === 'all'
                ? 'Log out all other devices?'
                : `Revoke ${confirm.session.device}?`}
            </h2>
            <p>
              {confirm.type === 'all'
                ? 'Every other device will be signed out of your Atrio store immediately. This device will stay signed in.'
                : 'This device will be signed out of your Atrio store immediately and will need to log in again.'}
            </p>
            <div className="sessions-modal-actions">
              <button
                type="button"
                className="sessions-modal-cancel"
                onClick={() => setConfirm(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="sessions-modal-confirm"
                onClick={() =>
                  confirm.type === 'all'
                    ? doLogoutAll()
                    : doRevoke(confirm.session)
                }
              >
                {confirm.type === 'all' ? 'Log out all' : 'Revoke session'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
