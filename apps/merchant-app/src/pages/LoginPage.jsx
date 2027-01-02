import { useState } from 'react';
import useTheme from '../hooks/useTheme.js';
import useLanguage from '../i18n/useLanguage.js';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { apiFetch, storeTokens, API_BASE_URL } from '../services/api.js';
import AuthBrandPanel from '../components/AuthBrandPanel.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import eyeIcon from '../assets/eye-icon.svg';
import eyeOffIcon from '../assets/eye-off-icon.svg';
import googleIcon from '../assets/google-icon.svg';
import './AuthPages.css';

// S1-22 / RA-04 (AAECSB-14): merchant login form. Generic error only,
// so the form never reveals whether an email is registered.
export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const verified = searchParams.get('verified');
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { t, dir, language } = useLanguage();
  const [showPassword, setShowPassword] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  function validate() {
    const next = {};
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      next.email = 'Enter a valid email address.';
    if (!form.password) next.password = 'Password is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e) {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;
    setSubmitting(true);
    try {
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: form.email.trim(),
          password: form.password,
        }),
      });
      storeTokens(data);
      navigate(location.state?.from || '/dashboard', { replace: true });
    } catch (err) {
      setErrors({ email: true, password: true });
      setSubmitError(err.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleGoogleLogin() {
    window.location.href = `${API_BASE_URL}/api/auth/google?mode=login`;
  }

  return (
    <div className="auth-page" data-theme={theme} dir={dir} lang={language}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="auth-main">
        <div className="auth-card">
          <section className="auth-form-panel">
            <h1 className="auth-title">{t('Welcome back')}</h1>
            <p className="auth-subtitle">{t('Sign in to manage your store, products and orders.')}</p>
            {verified === '1' && (
              <p className="auth-success" role="status">{t('Email verified. Please log in.')}</p>
            )}
            {verified === '0' && (
              <p className="auth-submit-error" role="alert">{t('That verification link was invalid or expired.')}{' '}
                <Link to="/verify-email">{t('Resend verification email')}</Link>
              </p>
            )}
            {searchParams.get('registered') === 'google' && (
              <p className="auth-success" role="status">{t('Account created with Google. Please log in with Google.')}</p>
            )}
            {location.state?.passwordReset && (
              <p className="auth-success">{t('Password reset. Please log in with your new password.')}</p>
            )}
            {location.state?.registered && (
              <p className="auth-success">{t('Account created. Please verify your email, then log in.')}</p>
            )}
            <form className="auth-form" onSubmit={onSubmit} noValidate>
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
                {typeof errors.email === 'string' && (
                  <p className="auth-error" role="alert">
                    {t(errors.email)}
                  </p>
                )}
              </div>
              <div className={`auth-field${errors.password ? ' has-error' : ''}`}>
                <div className="auth-label-row">
                  <label htmlFor="password">{t('Password')}</label>
                  <Link className="auth-forgot-link" to="/forgot-password">{t('Forgot password?')}</Link>
                </div>
                <div className="auth-input-wrap">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={set('password')}
                    autoComplete="current-password"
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
                    <img src={showPassword ? eyeOffIcon : eyeIcon} alt="" width="16" height="16" />
                  </button>
                </div>
                {typeof errors.password === 'string' && (
                  <p className="auth-error" role="alert">
                    {t(errors.password)}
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
                {t(submitting ? 'Logging in…' : 'Log in')}
              </button>
              <div className="auth-divider" aria-hidden="true">
                <span>{t('Or continue with')}</span>
              </div>
              <button
                type="button"
                className="auth-google-button"
                onClick={handleGoogleLogin}
              >
                <img src={googleIcon} alt="" width="18" height="18" />{t('Login with Google')}</button>
            </form>
            <p className="auth-footer">{t("Didn't get the verification email?")}{' '}
              <Link to="/verify-email">{t('Resend it')}</Link>
            </p>
            <p className="auth-footer">{t('New to Atrio?')}{' '}
              <Link to="/register">{t('Create your store account')}</Link>
            </p>
          </section>
          <AuthBrandPanel />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
