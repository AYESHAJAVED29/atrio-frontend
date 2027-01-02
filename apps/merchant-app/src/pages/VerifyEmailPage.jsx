import { useState } from 'react';
import useTheme from '../hooks/useTheme.js';
import useLanguage from '../i18n/useLanguage.js';
import { Link, useSearchParams } from 'react-router-dom';
import { resendVerification } from '../services/api.js';
import AuthBrandPanel from '../components/AuthBrandPanel.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import './AuthPages.css';

// Resend-verification form (POST /api/auth/resend-verification { email },
// always a generic 200 so it never leaks account existence). The emailed link
// itself goes to the backend, which redirects to /login?verified=1 or 0.
export default function VerifyEmailPage() {
  const [params] = useSearchParams();
  const [email, setEmail] = useState(params.get('email') || '');
  const [emailError, setEmailError] = useState('');
  const [resent, setResent] = useState(false);
  const [resending, setResending] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { t, dir, language } = useLanguage();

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

  return (
    <div className="auth-page" data-theme={theme} dir={dir} lang={language}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="auth-main">
        <div className="auth-card">
          <section className="auth-form-panel">
            <Link className="auth-back-link" to="/login">{t('‹ Back to login')}</Link>
            <p className="auth-eyebrow">{t('EMAIL VERIFICATION')}</p>
            <h1 className="auth-title">{t('Verify your email')}</h1>
            <p className="auth-subtitle">{t('Enter your email address and we will send you a new verification link.')}</p>
            <form className="auth-form" onSubmit={onResend} noValidate>
              <div className={`auth-field${emailError ? ' has-error' : ''}`}>
                <label htmlFor="resend-email">{t('Email')}</label>
                <input id="resend-email" type="email" autoComplete="email" placeholder="you@example.com"
                  value={email} onChange={(e) => setEmail(e.target.value)} />
                {emailError && <p className="auth-error" role="alert">{t(emailError)}</p>}
              </div>
              {resent && (
                <p className="auth-success" role="status">{t('If an unverified account exists for that email, a new verification link has been sent.')}</p>
              )}
              <button className="auth-submit" type="submit" disabled={resending}>
                {t(resending ? 'Sending…' : 'Resend verification email')}
              </button>
            </form>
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
