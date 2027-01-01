import { useCallback, useEffect, useState } from 'react';
import useTheme from '../hooks/useTheme.js';
import useLanguage from '../i18n/useLanguage.js';
import { Link, useNavigate } from 'react-router-dom';
import AuthBrandPanel from '../components/AuthBrandPanel.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import { listSessions, logout, revokeSession } from '../services/api.js';
import './AuthPages.css';

// S1-35 / RA-07: real active sessions from GET /api/auth/sessions
// ({ sessions: [{ id, createdAt, lastUsedAt, expiresAt, userAgent, ip,
// current }] }); revoke via DELETE /api/auth/sessions/:id.

function describeUserAgent(ua) {
  if (!ua) return { device: 'Unknown device', browser: 'Unknown browser', icon: 'desktop' };
  const browser =
    /Edg\//.test(ua) ? 'Edge' :
    /OPR\//.test(ua) ? 'Opera' :
    /Firefox\//.test(ua) ? 'Firefox' :
    /Chrome\//.test(ua) ? 'Chrome' :
    /Safari\//.test(ua) ? 'Safari' : 'Browser';
  let device = 'Desktop', os = '', icon = 'desktop';
  if (/iPhone/.test(ua)) { device = 'iPhone'; os = 'iOS'; icon = 'phone'; }
  else if (/iPad/.test(ua)) { device = 'iPad'; os = 'iPadOS'; icon = 'phone'; }
  else if (/Android/.test(ua)) { device = 'Android phone'; os = 'Android'; icon = 'phone'; }
  else if (/Macintosh|Mac OS X/.test(ua)) { device = 'Mac'; os = 'macOS'; icon = 'laptop'; }
  else if (/Windows/.test(ua)) { device = 'Windows PC'; os = 'Windows'; }
  else if (/Linux/.test(ua)) { device = 'Linux computer'; os = 'Linux'; }
  return { device, browser: os ? `${browser} · ${os}` : browser, icon };
}

function formatWhen(value) {
  if (!value) return '';
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleString([], {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: 'numeric', minute: '2-digit',
  });
}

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
  const navigate = useNavigate();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirm, setConfirm] = useState(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const { theme, toggleTheme } = useTheme();
  const { t, dir, language } = useLanguage();

  const load = useCallback(async () => {
    setLoading(true); setError('');
    try {
      const data = await listSessions();
      setSessions(Array.isArray(data.sessions) ? data.sessions : []);
    } catch (err) {
      if (err.status === 401) { navigate('/login', { replace: true }); return; }
      setError(err.message || 'Could not load your sessions. Please try again.');
    } finally { setLoading(false); }
  }, [navigate]);

  useEffect(() => { load(); }, [load]);

  const others = sessions.filter((s) => !s.current);

  async function doRevoke(session) {
    setBusy(true); setError('');
    try {
      await revokeSession(session.id);
      setSessions((prev) => prev.filter((s) => s.id !== session.id));
      setNotice('That session has been signed out.');
      setConfirm(null);
    } catch (err) {
      setError(err.message || 'Could not revoke that session. Please try again.');
      setConfirm(null);
    } finally { setBusy(false); }
  }

  async function doLogoutAll() {
    setBusy(true); setError('');
    try {
      // No bulk endpoint: revoke each other session.
      for (const s of others) await revokeSession(s.id);
      setSessions((prev) => prev.filter((s) => s.current));
      setNotice('All other devices have been signed out.');
      setConfirm(null);
    } catch (err) {
      setError(err.message || 'Could not sign out all devices. Please try again.');
      setConfirm(null);
      load();
    } finally { setBusy(false); }
  }

  async function doLogout() {
    await logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="auth-page sessions-page" data-theme={theme} dir={dir} lang={language}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="auth-main">
        <div className="auth-card">
          <section className="auth-form-panel">
            <Link className="auth-back-link" to="/dashboard">{t('‹ Back to dashboard')}</Link>
            <p className="auth-eyebrow">{t('ACCOUNT SECURITY')}</p>
            <h1 className="auth-title">{t('Active sessions')}</h1>
            <p className="auth-subtitle">{t("These devices are currently signed in to your Atrio store. Revoke any session you don't recognise.")}</p>

            {notice && (
              <p className="auth-success sessions-notice" role="status">{notice}</p>
            )}
            {error && (
              <p className="auth-submit-error" role="alert">{error}</p>
            )}
            {loading && <p className="auth-subtitle" role="status">{t('Loading sessions…')}</p>}

            {!loading && !error && (
              <ul className="sessions-list">
                {sessions.map((session) => {
                  const info = describeUserAgent(session.userAgent);
                  return (
                    <li key={session.id}
                      className={`session-item${session.current ? ' is-current' : ''}`}>
                      <span className="session-icon"><DeviceIcon type={info.icon} /></span>
                      <div className="session-meta">
                        <p className="session-device">
                          {info.device}
                          {session.current && <span className="session-pill">{t('THIS DEVICE')}</span>}
                        </p>
                        <p className="session-detail">{info.browser}</p>
                        <p className="session-detail">
                          {[session.ip, session.current ? t('Active now')
                            : `${t('Last active')} ${formatWhen(session.lastUsedAt || session.createdAt)}`]
                            .filter(Boolean).join(' · ')}
                        </p>
                        {session.expiresAt && (
                          <p className="session-detail">{t('Expires')} {formatWhen(session.expiresAt)}</p>
                        )}
                      </div>
                      {!session.current && (
                        <button type="button" className="session-revoke" disabled={busy}
                          onClick={() => setConfirm({ type: 'revoke', session, label: info.device })}>{t('Revoke')}</button>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}

            {!loading && others.length === 0 && sessions.length > 0 && (
              <div className="sessions-empty">
                <p className="sessions-empty-title">{t('No other active sessions')}</p>
                <p>{t('Only this device is signed in to your store right now.')}</p>
              </div>
            )}

            {others.length > 0 && (
              <button type="button" className="auth-submit sessions-logout-all" disabled={busy}
                onClick={() => setConfirm({ type: 'all' })}>{t('Log out all other devices')}</button>
            )}
            <button type="button" className="auth-submit" disabled={busy} onClick={doLogout}>{t('Log out of this device')}</button>

            <div className="auth-info-box sessions-info-box">
              <span className="forgot-info-icon" aria-hidden="true">i</span>
              <p>
                <strong>{t("Don't recognise a device?")}</strong>{t('Revoke its session and change your password straight away to keep your storefront secure.')}</p>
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
        <div className="sessions-modal-backdrop" role="presentation"
          onClick={() => !busy && setConfirm(null)}>
          <div className="sessions-modal" role="dialog" aria-modal="true"
            aria-labelledby="sessions-modal-title" onClick={(e) => e.stopPropagation()}>
            <h2 id="sessions-modal-title">
              {confirm.type === 'all'
                ? t('Log out all other devices?')
                : language === 'ur'
                  ? `${confirm.label}: ${t('Revoke this session?')}`
                  : `Revoke ${confirm.label} session?`}
            </h2>
            <p>
              {t(confirm.type === 'all'
                ? 'Every other device will be signed out of your Atrio store immediately. This device will stay signed in.'
                : 'This device will be signed out of your Atrio store immediately and will need to log in again.')}
            </p>
            <div className="sessions-modal-actions">
              <button type="button" className="sessions-modal-cancel" disabled={busy}
                onClick={() => setConfirm(null)}>{t('Cancel')}</button>
              <button type="button" className="sessions-modal-confirm" disabled={busy}
                onClick={() => (confirm.type === 'all' ? doLogoutAll() : doRevoke(confirm.session))}>
                {t(busy ? 'Working…' : confirm.type === 'all' ? 'Log out all' : 'Revoke session')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
