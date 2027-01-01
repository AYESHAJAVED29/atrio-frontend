import useTheme from '../hooks/useTheme.js';
import { Link, useNavigate } from 'react-router-dom';
import { getStoredUser, logout } from '../services/api.js';
import AuthBrandPanel from '../components/AuthBrandPanel.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import './AuthPages.css';

// Protected merchant landing after login / Google sign-in.
export default function DashboardPage() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const user = getStoredUser();

  async function onLogout() {
    await logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="auth-page" data-theme={theme}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="auth-main">
        <div className="auth-card">
          <section className="auth-form-panel">
            <p className="auth-eyebrow">DASHBOARD</p>
            <h1 className="auth-title">Welcome{user?.name ? `, ${user.name}` : ''}</h1>
            <p className="auth-subtitle">
              {user?.email ? `Signed in as ${user.email}. ` : ''}
              Manage your store from here.
            </p>
            <div className="auth-form">
              <Link className="auth-submit" to="/active-sessions"
                style={{ textDecoration: 'none', textAlign: 'center' }}>
                Active sessions
              </Link>
              <button type="button" className="auth-submit" onClick={onLogout}>
                Log out
              </button>
            </div>
          </section>
          <AuthBrandPanel variant="secure" />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
