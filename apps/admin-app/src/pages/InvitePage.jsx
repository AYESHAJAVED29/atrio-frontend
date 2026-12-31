import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthCard from '../components/AuthCard.jsx';
import { getAdminUser, inviteSupportStaff } from '../services/api.js';

// S1-43: Invite support staff. POST /api/admin/support/invites { email }
// Super Admin (2FA-verified) only. Pending list / resend APIs are not in the
// backend contract yet, so no pending list is shown here.
export default function InvitePage() {
  const navigate = useNavigate();
  const user = getAdminUser();
  const [email, setEmail] = useState('');
  const [fieldError, setFieldError] = useState('');
  const [banner, setBanner] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(null); // { email, expiresAt }

  if (user?.role && user.role !== 'super_admin') {
    return (
      <AuthCard title="Access denied"
        subtitle="Only the Super Admin can invite support staff.">
        <div className="auth-form">
          <button className="btn" onClick={() => navigate('/')}>Back</button>
        </div>
      </AuthCard>
    );
  }

  async function onSubmit(e) {
    e.preventDefault();
    const value = email.trim().toLowerCase();
    if (!value) { setFieldError('Email is required.'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setFieldError('Enter a valid email address.'); return;
    }
    setFieldError(''); setBanner(''); setLoading(true);
    try {
      const data = await inviteSupportStaff(value);
      setSent({ email: data.email || value, expiresAt: data.expiresAt });
    } catch (err) {
      if (err.code === 'EMAIL_EXISTS') {
        setBanner('An account with this email already exists.');
      } else if (err.status === 403) {
        setBanner('Only the Super Admin can invite support staff.');
      } else if (err.status === 401) {
        setBanner('Your session has expired. Please sign in again.');
      } else {
        setBanner(err.message || 'Could not send the invitation. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  function sendAnother() {
    setSent(null); setEmail(''); setBanner(''); setFieldError('');
  }

  const expiryText = sent?.expiresAt
    ? new Date(sent.expiresAt).toLocaleString([], {
        day: 'numeric', month: 'short', year: 'numeric',
        hour: 'numeric', minute: '2-digit',
      })
    : null;

  return (
    <AuthCard wide title="Invite support staff"
      subtitle="Send an invitation email. They will set their own password and two-factor authentication.">
      <div className="invite-layout">
        <div className="invite-info">
          <p className="invite-info-title">How it works</p>
          <ol className="steps">
            <li>Enter the support staff member's <strong>email address</strong>.</li>
            <li>They receive an invitation link, valid for <strong>48 hours</strong>.</li>
            <li>They set their password and <strong>two-factor authentication</strong>.</li>
          </ol>
          <p className="note" style={{ textAlign: 'left' }}>
            Sending a new invitation to the same email replaces the previous one.
          </p>
        </div>
        {sent ? (
          <div className="auth-form invite-form">
            <div className="success-banner" role="status">
              Invitation sent to {sent.email}
            </div>
            <p className="note">
              The invitation link expires in 48 hours
              {expiryText ? <> ({expiryText})</> : null}.
            </p>
            <button className="btn" onClick={sendAnother}>Send another invitation</button>
            <button className="btn btn-secondary" onClick={() => navigate('/')}>Back</button>
          </div>
        ) : (
          <form className="auth-form invite-form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="invite-email">Email</label>
              <input id="invite-email" type="email" autoComplete="email"
                placeholder="support@example.com" value={email}
                className={fieldError ? 'invalid' : ''}
                onChange={(e) => { setEmail(e.target.value); setFieldError(''); }} />
              {fieldError ? <div className="error">{fieldError}</div> : null}
            </div>
            {banner ? <div className="banner" role="alert">{banner}</div> : null}
            <button className="btn" type="submit" disabled={loading}>
              {loading ? <><span className="spinner" /> Sending…</> : 'Send invitation'}
            </button>
            <button className="btn btn-secondary" type="button"
              onClick={() => navigate('/')}>Back</button>
          </form>
        )}
      </div>
    </AuthCard>
  );
}
