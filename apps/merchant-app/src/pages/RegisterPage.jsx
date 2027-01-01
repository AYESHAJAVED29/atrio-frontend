import { useState } from 'react';
import useTheme from '../hooks/useTheme.js';
import useLanguage from '../i18n/useLanguage.js';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch, API_BASE_URL } from '../services/api.js';
import AuthBrandPanel from '../components/AuthBrandPanel.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import eyeIcon from '../assets/eye-icon.svg';
import googleIcon from '../assets/google-icon.svg';
import './AuthPages.css';

// S1-10 / RA-01 (AAECSB-11): merchant registration form.
export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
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
    if (!form.name.trim()) next.name = 'Name is required.';
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address.';
    if (!form.password) next.password = 'Password is required.';
    else if (form.password.length < 10)
      next.password = 'Password must be at least 10 characters.';
    if (!form.confirmPassword)
      next.confirmPassword = 'Confirm password is required.';
    else if (form.confirmPassword !== form.password)
      next.confirmPassword = 'Passwords do not match.';
    if (!acceptedTerms)
      next.terms = 'You must accept the Terms of Service and Privacy Policy.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;
    setSubmitting(true);
    try {
      await apiFetch('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          password: form.password,
          confirmPassword: form.confirmPassword,
          termsAccepted: true,
        }),
      });
      navigate('/login', { replace: true, state: { registered: true } });
    } catch (err) {
      setSubmitError(err.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleGoogleRegister() {
    if (!acceptedTerms) {
      setErrors({
        terms: 'You must accept the Terms of Service and Privacy Policy.',
      });
      return;
    }
    window.location.href = `${API_BASE_URL}/api/auth/google?mode=register&termsAccepted=true`;
  }

  return (
    <div className="auth-page" data-theme={theme} dir={dir} lang={language}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="auth-main">
        <div className="auth-card">
          <section className="auth-form-panel">
            <h1 className="auth-title">{t('Create your account')}</h1>
            <p className="auth-subtitle">{t('Start building your store with Atrio.')}</p>
            <form className="auth-form" onSubmit={onSubmit} noValidate>
              <div className={`auth-field${errors.name ? ' has-error' : ''}`}>
                <label htmlFor="name">{t('Full name')}</label>
                <input
                  id="name"
                  type="text"
                  maxLength={100}
                  value={form.name}
                  onChange={set('name')}
                  autoComplete="name"
                  placeholder=""
                />
                {errors.name && (
                  <p className="auth-error" role="alert">
                    {t(errors.name)}
                  </p>
                )}
              </div>
              <div className={`auth-field${errors.email ? ' has-error' : ''}`}>
                <label htmlFor="email">{t('Email')}</label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  autoComplete="email"
                  placeholder=""
                />
                {errors.email && (
                  <p className="auth-error" role="alert">
                    {t(errors.email)}
                  </p>
                )}
              </div>
              <div className={`auth-field${errors.password ? ' has-error' : ''}`}>
                <label htmlFor="password">{t('Password')}</label>
                <div className="auth-input-wrap">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={set('password')}
                    autoComplete="new-password"
                    aria-describedby="password-hint"
                    placeholder=""
                  />
                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                  >
                    <img src={eyeIcon} alt="" width="16" height="16" />
                  </button>
                </div>
                <p className="auth-hint" id="password-hint">{t('At least 10 characters.')}</p>
                {errors.password && (
                  <p className="auth-error" role="alert">
                    {t(errors.password)}
                  </p>
                )}
              </div>
              <div className={`auth-field${errors.confirmPassword ? ' has-error' : ''}`}>
                <label htmlFor="confirmPassword">{t('Confirm password')}</label>
                <div className="auth-input-wrap">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={set('confirmPassword')}
                    autoComplete="new-password"
                    placeholder=""
                  />
                  <button
                    type="button"
                    className="auth-password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={
                      showConfirmPassword
                        ? 'Hide confirm password'
                        : 'Show confirm password'
                    }
                  >
                    <img src={eyeIcon} alt="" width="16" height="16" />
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="auth-error" role="alert">
                    {t(errors.confirmPassword)}
                  </p>
                )}
              </div>
              <div>
                <label className="auth-terms">
                  <input
                    type="checkbox"
                    checked={acceptedTerms}
                    onChange={(e) => setAcceptedTerms(e.target.checked)}
                  />
                  <span>
{/* Urdu follows the Figma sentence, which puts "I agree" at the end. */}
                    {language === 'ur' ? 'میں' : 'I agree to the'}{' '}
                    <Link to="/terms" target="_blank">{t('Terms of Service')}</Link>{' '}
                    {language === 'ur' ? 'اور' : 'and'}{' '}
                    <Link to="/privacy" target="_blank">{t('Privacy Policy')}</Link>
                    {language === 'ur' ? ' سے متفق ہوں' : ''}
                  </span>
                </label>
                {errors.terms && (
                  <p className="auth-error" role="alert">
                    {t(errors.terms)}
                  </p>
                )}
              </div>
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
                {t(submitting ? 'Creating account…' : 'Create account')}
              </button>
              <div className="auth-divider" aria-hidden="true">
                <span>{t('Or continue with')}</span>
              </div>
              <button
                type="button"
                className="auth-google-button"
                onClick={handleGoogleRegister}
              >
                <img src={googleIcon} alt="" width="18" height="18" />{t('Login with Google')}</button>
            </form>
            <p className="auth-footer">
              Already have an account? <Link to="/login">{t('Log in')}</Link>
            </p>
          </section>
          <AuthBrandPanel />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
