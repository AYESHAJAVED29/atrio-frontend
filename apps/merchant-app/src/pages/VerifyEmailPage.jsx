import { useEffect, useRef, useState } from 'react';
import useTheme from '../hooks/useTheme.js';
import useLanguage from '../i18n/useLanguage.js';
import { Link, useSearchParams } from 'react-router-dom';
import { apiFetch, resendVerification } from '../services/api.js';
import AuthBrandPanel from '../components/AuthBrandPanel.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import './AuthPages.css';

// Landing page for email verification: backend redirects browser clicks to
// ?verified=1 (success) / ?verified=0 (failure). A ?token= link is also
// honoured by calling GET /api/auth/verify-email directly. Includes the
// resend-verification form (POST /api/auth/resend-verification { email },
// always a generic 200 so it never leaks account existence).
export default function VerifyEmailPage() {
  const [params] = useSearchParams();
  const verified = params.get('verified');
  const token = params.get('token');
  const [state, setState] = useState(
    verified === '1' ? 'success' : verified === '0' ? 'failed' : token ? 'checking' : 'idle'
  );
  const [email, setEmail] = useState(params.get('email') || '');
  const [emailError, setEmailError] = useState('');
  const [resent, setResent] = useState(false);
  const [resending, setResending] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { t, dir, language } = useLanguage();
  const attempted = useRef(false);

  useEffect(() => {
    if (!token || attempted.current) return;
    attempted.current = true;
    apiFetch(`/api/auth/verify-email?token=${encodeURIComponent(token)}`)
      .then(() => setState('success'))
      .catch(() => setState('failed'));
  }, [token]);

  async function onResend(e) {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setEmailError(''); setResent(false); setResending(true);
    try {
      await resendVerification(value);
      setResent(true);
    } catch {
      // Generic message either way; still show the neutral confirmation.
      setResent(true);
    } finally { setResending(false); }
  }

  const title = state === 'success' ? 'Email verified'
    : state === 'failed' ? 'Verification failed'
    : state === 'checking' ? 'Verifying your email…' : 'Verify your email';
  const subtitle = state === 'success'
    ? 'Your email address has been verified. You can now log in to your store.'
    : state === 'failed'
      ? 'This verification link is invalid or has expired. Request a new one below.'
      : state === 'checking'
        ? 'Please wait while we confirm your verification link.'
        : 'Enter your email address and we will send you a new verification link.';

  return (
    <div className="auth-page" data-theme={theme} dir={dir} lang={language}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="auth-main">
        <div className="auth-card">
          <section className="auth-form-panel">
            <h1 className="auth-title">{t(title)}</h1>
            <p className="auth-subtitle">{t(subtitle)}</p>
            {state === 'success' && (
              <p className="auth-success" role="status">{t('Email verified successfully.')}</p>
            )}
            {state === 'failed' && (
              <p className="auth-submit-error" role="alert">{t('We could not verify your email with that link.')}</p>
            )}
            {state !== 'success' && state !== 'checking' && (
              <form className="auth-form" onSubmit={onResend} noValidate>
                <div className={`auth-field${emailError ? ' has-error' : ''}`}>
                  <label htmlFor="resend-email">{t('Email')}</label>
                  <input id="resend-email" type="email" autoComplete="email"
                    value={email} onChange={(e) => setEmail(e.target.value)} />
                  {emailError && <p className="auth-error" role="alert">{emailError}</p>}
                </div>
                {resent && (
                  <p className="auth-success" role="status">{t('If an unverified account exists for that email, a new verification link has been sent.')}</p>
                )}
                <button className="auth-submit" type="submit" disabled={resending}>
                  {t(resending ? 'Sending…' : 'Resend verification email')}
                </button>
              </form>
            )}
            <p className="auth-footer">
              <Link to="/login">{t('Go to log in')}</Link>
            </p>
          </section>
          <AuthBrandPanel variant="secure" />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
