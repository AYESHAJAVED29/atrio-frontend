import { useState } from 'react';
import useTheme from '../hooks/useTheme.js';
import useLanguage from '../i18n/useLanguage.js';
import { Link } from 'react-router-dom';
import { apiFetch } from '../services/api.js';
import AuthBrandPanel from '../components/AuthBrandPanel.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import './AuthPages.css';

// S1-30 / RA-06 (AAECSB-16): request a password reset link by email.
// Backend always returns a generic success message, so this form never
// reveals whether an email is registered.
export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { t, dir, language } = useLanguage();

  async function onSubmit(e) {
    e.preventDefault();
    setSubmitError('');
    setSuccess('');
    if (!email.trim()) {
      setError('Email is required.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const data = await apiFetch('/api/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim() }),
      });
      setSuccess(
        data?.message ||
          'If an account exists for this email, a password reset link has been sent.'
      );
      setEmail('');
    } catch (err) {
      setSubmitError(
        err.message || 'Could not send reset link. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page forgot-page" data-theme={theme} dir={dir} lang={language}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="auth-main">
        <div className="auth-card">
          <section className="auth-form-panel">
            <Link className="auth-back-link" to="/login">{t('‹ Back to login')}</Link>
            <p className="auth-eyebrow">{t('ACCOUNT RECOVERY')}</p>
            <h1 className="auth-title">{t('Reset your password')}</h1>
            <p className="auth-subtitle">{t("Enter the email address associated with your Atrio store and we'll send you a secure reset link.")}</p>
            <form className="auth-form" onSubmit={onSubmit} noValidate>
              <div className={`auth-field${error ? ' has-error' : ''}`}>
                <label htmlFor="email">{t('Email')}</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  placeholder=""
                />
                {error && (
                  <p className="auth-error" role="alert">
                    {t(error)}
                  </p>
                )}
              </div>
              {success && (
                <p className="auth-success forgot-success" role="status">
                  {t(success)}
                </p>
              )}
              {submitError && (
                <p className="auth-submit-error" role="alert">
                  {t(submitError)}
                </p>
              )}
              <button
                className="auth-submit"
                type="submit"
                disabled={submitting}
              >
                {t(submitting ? 'Sending…' : 'Send reset link')}
              </button>
            </form>
            <div className="auth-info-box forgot-info-box">
              <span className="forgot-info-icon" aria-hidden="true">
                i
              </span>
              <p>
                <strong>{t("Didn't receive an email?")}</strong>{t('Check your spam folder or verify you used the email registered with your storefront.')}</p>
            </div>
            <p className="auth-footer">
              Remembered your password? <Link to="/login">{t('Log in')}</Link>
            </p>
          </section>
          <AuthBrandPanel />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
