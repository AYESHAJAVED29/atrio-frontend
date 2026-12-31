import { Link, useNavigate } from 'react-router-dom';
import AuthCard from '../components/AuthCard.jsx';
import { clearAdminSession, getAdminUser } from '../services/api.js';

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
          onClick={() => { clearAdminSession(); navigate('/login'); }}>Sign out</button>
      </div>
    </AuthCard>
  );
}

// S1-52 will build the QR / setup-code enrolment screens here.
export function SetupTwoFactorPage() {
  const navigate = useNavigate();
  return (
    <AuthCard title="Set up two-factor authentication"
      subtitle="First-time setup screens are coming in the next ticket (S1-52). Your enrolment token is saved for this session.">
      <div className="auth-form">
        <button className="btn btn-secondary"
          onClick={() => { clearAdminSession(); navigate('/login'); }}>Cancel and sign out</button>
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
        <button className="btn" onClick={() => navigate('/invite')}>Invite support staff</button>
        <button className="btn btn-secondary"
          onClick={() => { clearAdminSession(); navigate('/login'); }}>Sign out</button>
      </div>
    </AuthCard>
  );
}

// S1-43 will build the invite form here.
export function InvitePlaceholderPage() {
  const navigate = useNavigate();
  return (
    <AuthCard title="Invite support staff"
      subtitle="The invite form is coming in ticket S1-43.">
      <div className="auth-form">
        <button className="btn btn-secondary" onClick={() => navigate('/')}>Back</button>
      </div>
    </AuthCard>
  );
}
