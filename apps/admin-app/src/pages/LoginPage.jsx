import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthCard from '../components/AuthCard.jsx';
import PasswordField from '../components/PasswordField.jsx';
import useLockout from '../components/useLockout.js';
import { adminLogin, storeAdminSession, storeEnrolment, storePendingLogin } from '../services/api.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const navigate = useNavigate();
  const lockout = useLockout();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!email.trim()) next.email = 'Email is required';
    else if (!EMAIL_RE.test(email.trim())) next.email = 'Enter a valid email address.';
    if (!password) next.password = 'Password is required';
    setErrors(next);
    setBanner('');
    if (Object.keys(next).length || lockout.locked) return;
    setLoading(true);
    try {
      const data = await adminLogin({ email: email.trim(), password });
      if (data.enrolmentRequired) {
        storeEnrolment(data.enrolmentToken, data.user?.role === 'platform_support' ? 'support' : 'admin');
        navigate('/setup-2fa');
        return;
      }
      storeAdminSession(data);
      navigate('/');
    } catch (err) {
      if (err.code === 'TWO_FACTOR_REQUIRED') {
        storePendingLogin(email.trim(), password);
        navigate('/two-factor');
      } else if (err.code === 'ACCOUNT_LOCKED' || err.status === 429) {
        lockout.start(err.retryAfterSeconds);
        setBanner('Too many failed login attempts. Please try again later.');
      } else if (err.code === 'INVALID_CREDENTIALS' || err.status === 401) {
        setBanner('Invalid email or password');
      } else {
        setBanner(err.message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthCard title="Sign in">
      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label>Email</label>
          <input type="email" value={email} placeholder="Email" autoComplete="email"
            className={errors.email ? 'invalid' : ''}
            onChange={(e) => setEmail(e.target.value)} />
          {errors.email ? <div className="error">{errors.email}</div> : null}
        </div>
        <PasswordField label="Password" value={password} onChange={setPassword}
          error={errors.password} placeholder="Password" />
        {banner ? <div className="banner">{banner}{lockout.locked ? ` ${lockout.label}` : ''}</div> : null}
        <button className="btn" type="submit" disabled={loading || lockout.locked}>
          {loading ? <><span className="spinner" /> Please wait...</> : 'Sign in'}
        </button>
      </form>
      <div className="link-row"><Link to="/forgot-password">Forgot password?</Link></div>
      <p className="note">Two-factor authentication is required every time you sign in.</p>
    </AuthCard>
  );
}
