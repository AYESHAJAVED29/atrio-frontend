import { Link, useNavigate } from 'react-router-dom';
import AuthCard from '../components/AuthCard.jsx';
import { adminLogout, getAdminUser } from '../services/api.js';

export function ForgotPasswordPage() {
  return (
    <AuthCard title="Forgot password?"
      subtitle="Admin passwords cannot be reset from here. Please contact the Super Admin or your team to reset your password.">
      <div className="auth-form">
        <Link className="btn" to="/login" style={{ textDecoration: 'none' }}>Back to sign in</Link>
      </div>
    </AuthCard>
  );
}

export function SessionExpiredPage() {
  return (
    <AuthCard title="Session expired"
      subtitle="Your session has expired. Please sign in again.">
      <div className="auth-form">
        <Link className="btn" to="/login" style={{ textDecoration: 'none' }}>Sign in</Link>
      </div>
    </AuthCard>
  );
}

export function AccessDeniedPage() {
  const navigate = useNavigate();
  return (
    <AuthCard title="Access denied"
      subtitle="You do not have access to this page.">
      <div className="auth-form">
        <button className="btn" onClick={() => navigate('/')}>Back</button>
        <button className="btn btn-secondary"
          onClick={async () => { await adminLogout(); navigate('/login'); }}>Sign out</button>
      </div>
    </AuthCard>
  );
}

// Super Admin landing placeholder until dashboard tickets.
export function HomePage() {
  const navigate = useNavigate();
  const user = getAdminUser();
  return (
    <AuthCard title="Welcome"
      subtitle={user?.email ? `Signed in as ${user.email}` : 'You are signed in.'}>
      <div className="auth-form">
        {/* RA-10: the role decides which functions are shown. */}
        {user?.role === 'super_admin' ? (
          <button className="btn" onClick={() => navigate('/invite')}>Invite support staff</button>
        ) : null}
        <button className="btn btn-secondary"
          onClick={async () => { await adminLogout(); navigate('/login'); }}>Sign out</button>
      </div>
    </AuthCard>
  );
}

