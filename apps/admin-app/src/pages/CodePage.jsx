import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthCard from '../components/AuthCard.jsx';
import useLockout from '../components/useLockout.js';
import { adminLogin, clearAdminSession, getPendingLogin, storeAdminSession } from '../services/api.js';

// Shared code step: mode "totp" (/two-factor) or "recovery" (/account-recovery).
export default function CodePage({ mode }) {
  const navigate = useNavigate();
  const lockout = useLockout();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [banner, setBanner] = useState('');
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const isTotp = mode === 'totp';

  async function onSubmit(e) {
    e.preventDefault();
    setError(''); setBanner('');
    if (!code.trim()) {
      setError(isTotp ? 'Enter the 6-digit code.' : 'Enter a recovery code.');
      return;
    }
    const pending = getPendingLogin();
    if (!pending) { navigate('/login'); return; }
    setLoading(true);
    try {
      const data = await adminLogin({
        email: pending.email,
        password: pending.password,
        ...(isTotp ? { totpCode: code.trim() } : { recoveryCode: code.trim() }),
      });
      storeAdminSession(data);
      navigate('/');
    } catch (err) {
      if (err.code === 'ACCOUNT_LOCKED' || err.status === 429) {
        lockout.start(err.retryAfterSeconds);
        setBanner('Too many failed login attempts. Please try again later.');
      } else if (err.code === 'INVALID_TOTP' || err.status === 401) {
        setError(isTotp ? 'Invalid authentication code' : 'Invalid recovery code');
      } else {
        setBanner(err.message);
      }
    } finally { setLoading(false); }
  }

  return (
    <AuthCard
      title={isTotp ? 'Two-factor authentication' : 'Account recovery'}
      subtitle={isTotp
        ? 'Enter the 6-digit code from your authenticator app to continue.'
        : "Can't use your authenticator app? Enter one of your saved recovery codes instead."}>
      <form className="auth-form spaced" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label>{isTotp ? 'Authentication code' : 'Recovery code'}</label>
          <input value={code} placeholder={isTotp ? 'XXXXXX' : 'XXXXX-XXXXX'}
            className={`code-input${error ? ' invalid' : ''}`}
            inputMode={isTotp ? 'numeric' : 'text'} autoComplete="one-time-code"
            onChange={(e) => setCode(e.target.value)} />
          {error ? <div className="error">{error}</div> : null}
        </div>
        {banner ? <div className="banner">{banner}{lockout.locked ? ` ${lockout.label}` : ''}</div> : null}
        <button className="btn" type="submit" disabled={loading || lockout.locked}>
          {loading ? <><span className="spinner" /> Please wait...</> : 'Verify'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => setOpen((o) => !o)}>
          More options {open ? '⌃' : '⌄'}
        </button>
        {open ? (
          <button type="button" className="more-option"
            onClick={() => navigate(isTotp ? '/account-recovery' : '/two-factor')}>
            {isTotp ? 'Use a recovery code' : 'Use authenticator app'}
          </button>
        ) : null}
      </form>
      <div className="link-row">
        <button type="button" className="text-link"
          onClick={() => { clearAdminSession(); navigate('/login'); }}>
          Cancel and sign out
        </button>
      </div>
    </AuthCard>
  );
}
