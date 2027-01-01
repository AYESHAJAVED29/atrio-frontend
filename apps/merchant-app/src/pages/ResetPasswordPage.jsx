import { useState } from 'react';
import useTheme from '../hooks/useTheme.js';
import useLanguage from '../i18n/useLanguage.js';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { apiFetch } from '../services/api.js';
import AuthBrandPanel from '../components/AuthBrandPanel.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import eyeIcon from '../assets/eye-icon.svg';
import './AuthPages.css';

// S1-30 / RA-06 (AAECSB-16): set a new password from the emailed,
// single-use, expiring reset link (/reset-password?token=...).
export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const [form, setForm] = useState({ newPassword: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { t, dir, language } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  function validate() {
    const next = {};
    if (!form.newPassword) next.newPassword = 'Password is required.';
    else if (form.newPassword.length < 10)
      next.newPassword = 'Password must be at least 10 characters.';
    if (!form.confirmPassword)
      next.confirmPassword = 'Confirm password is required.';
    else if (form.confirmPassword !== form.newPassword)
      next.confirmPassword = 'Passwords do not match.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSubmitError('');
    if (!token) {
      setSubmitError(
        'This reset link is invalid or has expired. Please request a new one.'
      );
      return;
    }
    if (!validate()) return;
    setSubmitting(true);
    try {
      await apiFetch('/api/auth/reset-password', {
        method: 'POST',
        body: JSON.stringify({
          token,
          newPassword: form.newPassword,
          confirmPassword: form.confirmPassword,
        }),
      });
      navigate('/login', { replace: true, state: { passwordReset: true } });
    } catch (err) {
      setSubmitError(
        err.message || 'Could not reset password. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  const passwordField = (id, label, field, show, setShow, placeholder) => (
    <div className="auth-field">
      <label htmlFor={id}>{t(label)}</label>
      <div className="auth-input-wrap">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={form[field]}
          onChange={set(field)}
          autoComplete="new-password"
          placeholder={t(placeholder)}
        />
        <button
          type="button"
          className="auth-password-toggle"
          onClick={() => setShow(!show)}
          aria-label={t(show ? 'Hide password' : 'Show password')}
        >
          <img src={eyeIcon} alt="" width="16" height="16" />
        </button>
      </div>
      {errors[field] && (
        <p className="auth-error" role="alert">
          {t(errors[field])}
        </p>
      )}
    </div>
  );

  return (
    <div className="auth-page" data-theme={theme} dir={dir} lang={language}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="auth-main">
        <div className="auth-card">
          <section className="auth-form-panel">
            <Link className="auth-back-link" to="/login">{t('← Back to login')}</Link>
            <p className="auth-eyebrow">{t('ACCOUNT RECOVERY')}</p>
            <h1 className="auth-title">{t('Set a new password')}</h1>
            <p className="auth-subtitle">{t('Choose a strong new password for your Atrio store account.')}</p>
            {!token && (
              <p className="auth-submit-error" role="alert">{t('This reset link is invalid or has expired. Please request a new one.')}</p>
            )}
            <form className="auth-form" onSubmit={onSubmit} noValidate>
              {passwordField(
                'newPassword',
                'New Password',
                'newPassword',
                showPassword,
                setShowPassword,
                'Create a strong password'
              )}
              <p className="auth-hint">{t('At least 10 characters.')}</p>
              {passwordField(
                'confirmPassword',
                'Confirm Password',
                'confirmPassword',
                showConfirmPassword,
                setShowConfirmPassword,
                'Repeat your password'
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
                {t(submitting ? 'Resetting…' : 'Reset password')}
              </button>
            </form>
            <p className="auth-footer">
              Remembered your password? <Link to="/login">{t('Log in')}</Link>
            </p>
          </section>
          <AuthBrandPanel variant="secure" />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
