import { useEffect, useRef, useState } from 'react';
import useTheme from '../hooks/useTheme.js';
import useLanguage from '../i18n/useLanguage.js';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { exchangeGoogleCode, storeTokens } from '../services/api.js';
import PageLoader from '../components/PageLoader.jsx';
import AuthBrandPanel from '../components/AuthBrandPanel.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import './AuthPages.css';

// Google sign-in landing: /auth/google/callback?code=<one-time code>.
// The code is exchanged once via POST /api/auth/google/exchange { code };
// tokens are stored and the merchant goes to the dashboard. No tokens ever
// travel in the URL.
const ERRORS = {
  GOOGLE_NOT_LINKED:
    'This Google account is not linked to an Atrio account. Register with Google first, then log in.',
  ACCOUNT_EMAIL_UNVERIFIED:
    'An account with this email already exists but is not verified. Verify it from the email we sent, then try Google again.',
  GOOGLE_ACCOUNT_CONFLICT: 'This account is already linked to a different Google account.',
  GOOGLE_EMAIL_UNVERIFIED: 'Google has not verified this email address, so it cannot be used.',
  TERMS_REQUIRED:
    'Please accept the Terms of Service and Privacy Policy on the registration page first.',
  ADMIN_LOGIN_REQUIRED: 'Admin accounts must sign in through the admin app.',
};
const GENERIC_ERROR = 'Google sign-in was cancelled or did not complete. Please try again.';

export default function GoogleCallbackPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const { theme, toggleTheme } = useTheme();
  const { t, dir, language } = useLanguage();
  const attempted = useRef(false);

  useEffect(() => {
    if (attempted.current) return;
    attempted.current = true;
    const code = params.get('code');
    const oauthError = params.get('error');
    if (oauthError || !code) {
      setError(ERRORS[oauthError] || GENERIC_ERROR);
      return;
    }
    exchangeGoogleCode(code)
      .then((data) => {
        if (!data.accessToken) throw new Error('No session returned');
        storeTokens(data);
        navigate('/dashboard', { replace: true });
      })
      .catch((err) => {
        setError(err.message || 'Google sign-in failed. Please try again.');
      });
  }, [params, navigate]);

  // While Google sign-in is finishing there is only the blank loading screen.
  if (!error) return <PageLoader />;

  return (
    <div className="auth-page" data-theme={theme} dir={dir} lang={language}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="auth-main">
        <div className="auth-card">
          <section className="auth-form-panel">
            <Link className="auth-back-link" to="/login">{t('‹ Back to login')}</Link>
            <p className="auth-eyebrow">{t('GOOGLE SIGN-IN')}</p>
            <h1 className="auth-title">{t('Google sign-in failed')}</h1>
            <p className="auth-subtitle">
              {t("We couldn't sign you in with Google.")}
            </p>
            <p className="auth-submit-error" role="alert">{t(error)}</p>
            <p className="auth-footer"><Link to="/login">{t('Back to log in')}</Link></p>
          </section>
          <AuthBrandPanel variant="secure" />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
