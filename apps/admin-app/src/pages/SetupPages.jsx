import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import AuthCard from '../components/AuthCard.jsx';
import PasswordField from '../components/PasswordField.jsx';
import QrCode from '../components/QrCode.jsx';
import useLockout from '../components/useLockout.js';
import {
  acceptInvite, clearAdminSession, clearEnrolment, enrolTwoFactor,
  getEnrolmentKind, getEnrolmentToken, storeAdminSession, storeEnrolment,
  verifyTwoFactor,
} from '../services/api.js';

// Cache the enrol call per token so React StrictMode double-effects do not
// enrol twice (a second enrol would invalidate the first pending secret).
let enrolCache = { token: null, promise: null };
function enrolOnce(kind) {
  const token = getEnrolmentToken();
  if (enrolCache.token !== token) {
    enrolCache = { token, promise: enrolTwoFactor(kind) };
  }
  return enrolCache.promise;
}

function groupSecret(secret) {
  return (secret || '').replace(/\s+/g, '').replace(/(.{4})/g, '$1 ').trim();
}

export function SetupTwoFactorPage() {
  const navigate = useNavigate();
  const [option, setOption] = useState('qr');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (!getEnrolmentToken()) { navigate('/login', { replace: true }); return; }
    if (started.current) return;
    started.current = true;
    enrolOnce(getEnrolmentKind())
      .then(setData)
      .catch((err) => {
        if (err.code === 'TOTP_ALREADY_ENABLED') {
          setError('Two-factor authentication is already set up for this account. Please sign in.');
        } else if (err.status === 401) {
          setError('Your setup session has expired. Please sign in again.');
        } else {
          setError(err.message);
        }
      });
  }, [navigate]);

  const otpauth = data?.otpauthUri || data?.otpauthUrl || '';
  async function copyKey() {
    try {
      await navigator.clipboard.writeText(data.secret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { setCopied(false); }
  }

  return (
    <AuthCard title="Set up two-factor authentication"
      subtitle="Protect your account with an authenticator app. Choose one option below.">
      <div className="auth-form">
        <div className="option-list" role="radiogroup" aria-label="Setup option">
          <button type="button" role="radio" aria-checked={option === 'qr'}
            className={`option-card${option === 'qr' ? ' selected' : ''}`}
            onClick={() => setOption('qr')}>
            <span className="option-title">Scan QR code</span>
            <span className="option-text">Use your authenticator app camera</span>
          </button>
          <button type="button" role="radio" aria-checked={option === 'code'}
            className={`option-card${option === 'code' ? ' selected' : ''}`}
            onClick={() => setOption('code')}>
            <span className="option-title">Use setup code</span>
            <span className="option-text">Type the setup key manually</span>
          </button>
        </div>

        {error ? <div className="banner">{error}</div> : null}
        {!data && !error ? <p className="note">Loading your setup…</p> : null}

        {data && option === 'qr' ? (
          <div className="setup-panel">
            <ol className="steps">
              <li>Open your authenticator app (for example Google Authenticator).</li>
              <li>Tap <strong>+</strong> and choose <strong>Scan a QR code</strong>.</li>
              <li>Point your camera at this QR code.</li>
            </ol>
            <div className="qr-box"><QrCode value={otpauth} /></div>
          </div>
        ) : null}

        {data && option === 'code' ? (
          <div className="setup-panel">
            <ol className="steps">
              <li>Open your authenticator app and tap <strong>+</strong>.</li>
              <li>Choose <strong>Enter a setup key</strong>.</li>
              <li>Type your email as the account name and paste this setup key.</li>
            </ol>
            <div className="setup-key">{groupSecret(data.secret)}</div>
            <button type="button" className="btn btn-secondary" onClick={copyKey}>
              {copied ? 'Copied' : 'Copy setup key'}
            </button>
          </div>
        ) : null}

        {error ? (
          <Link className="btn" to="/login" style={{ textDecoration: 'none' }}>Back to sign in</Link>
        ) : (
          <button className="btn" type="button" disabled={!data}
            onClick={() => navigate('/setup-2fa/code')}>Continue</button>
        )}
        <button type="button" className="btn btn-secondary"
          onClick={() => { clearAdminSession(); navigate('/login'); }}>
          Cancel and sign out
        </button>
      </div>
    </AuthCard>
  );
}

export function EnterSetupCodePage() {
  const navigate = useNavigate();
  const lockout = useLockout();
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [banner, setBanner] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!getEnrolmentToken()) navigate('/login', { replace: true });
  }, [navigate]);

  async function onSubmit(e) {
    e.preventDefault();
    setError(''); setBanner('');
    if (!/^\d{6}$/.test(code.trim())) {
      setError('Enter the 6-digit code.');
      return;
    }
    const kind = getEnrolmentKind();
    setLoading(true);
    try {
      const data = await verifyTwoFactor(kind, code.trim());
      if (kind === 'support') {
        // Support verify returns no session and no recovery codes.
        clearEnrolment();
        navigate('/recovery-codes', { state: { codes: [], next: '/welcome' } });
      } else {
        storeAdminSession(data);
        navigate('/recovery-codes', {
          state: { codes: data.recoveryCodes || [], next: '/' },
        });
      }
    } catch (err) {
      if (err.code === 'ACCOUNT_LOCKED' || err.code === 'RATE_LIMITED' || err.status === 429) {
        lockout.start(err.retryAfterSeconds);
        setBanner('Too many failed attempts. Please try again later.');
      } else if (err.code === 'INVALID_TOTP' || err.status === 401) {
        setError('Invalid authentication code');
      } else if (err.code === 'TOTP_ENROLMENT_NOT_STARTED' || err.code === 'TOTP_NOT_STARTED') {
        setBanner('Setup was not started. Please go back and scan the QR code first.');
      } else if (err.code === 'TOTP_ALREADY_ENABLED') {
        setBanner('Two-factor authentication is already set up. Please sign in.');
      } else {
        setBanner(err.message);
      }
    } finally { setLoading(false); }
  }

  return (
    <AuthCard title="Enter authentication code"
      subtitle="Enter the 6-digit code from your authenticator app to finish setup.">
      <form className="auth-form spaced" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label>Authentication code</label>
          <input value={code} placeholder="XXXXXX" inputMode="numeric"
            autoComplete="one-time-code" maxLength={6}
            className={`code-input${error ? ' invalid' : ''}`}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))} />
          {error ? <div className="error">{error}</div> : null}
        </div>
        {banner ? <div className="banner">{banner}{lockout.locked ? ` ${lockout.label}` : ''}</div> : null}
        <button className="btn" type="submit" disabled={loading || lockout.locked}>
          {loading ? <><span className="spinner" /> Please wait...</> : 'Verify'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/setup-2fa')}>
          Back
        </button>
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

export function RecoveryCodesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const codes = location.state?.codes || [];
  const next = location.state?.next || '/';
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [ticked, setTicked] = useState(false);

  function download() {
    const text = [
      'Atrio recovery codes',
      '',
      'Keep these codes somewhere safe. Each code can be used only once.',
      'Never share these codes with anyone.',
      '',
      ...codes,
      '',
    ].join('\n');
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'atrio-recovery-codes.txt';
    a.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
  }
  async function copyCodes() {
    try {
      await navigator.clipboard.writeText(codes.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { setCopied(false); }
  }

  if (!codes.length) {
    return (
      <AuthCard title="Two-factor authentication is set up"
        subtitle="Your authenticator app is now connected. No recovery codes were provided for this account, so keep your authenticator app safe. If you lose it, contact the Super Admin.">
        <div className="auth-form">
          <button className="btn" type="button" onClick={() => navigate(next)}>Continue</button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Save your recovery codes"
      subtitle="If you lose your authenticator app, these codes are the only way back in. Each code can be used only once. Never share them with anyone.">
      <div className="auth-form">
        <div className="recovery-grid" aria-label="Recovery codes">
          {codes.map((c) => (
            <span key={c} className="recovery-code">{show ? c : '•••••-•••••'}</span>
          ))}
        </div>
        <div className="button-row">
          <button type="button" className="btn btn-secondary" onClick={() => setShow((s) => !s)}>
            {show ? 'Hide codes' : 'Show codes'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={copyCodes}>
            {copied ? 'Copied' : 'Copy codes'}
          </button>
        </div>
        <button type="button" className="btn btn-secondary" onClick={download}>
          Download atrio-recovery-codes.txt
        </button>
        <label className="check-row">
          <input type="checkbox" checked={ticked} onChange={(e) => setTicked(e.target.checked)} />
          <span>I have saved my recovery codes</span>
        </label>
        <button className="btn" type="button" disabled={!downloaded || !ticked}
          onClick={() => navigate(next)}>Continue</button>
        {!downloaded || !ticked ? (
          <p className="note">Download the file and tick the box to continue.</p>
        ) : null}
      </div>
    </AuthCard>
  );
}

function inviteErrorState(err) {
  const code = err?.code || '';
  if (/EXPIRED/.test(code)) return 'expired';
  if (/REVOKED|SUPERSEDED/.test(code)) return 'revoked';
  if (/USED|ACCEPTED/.test(code)) return 'used';
  return 'invalid';
}
const INVITE_MESSAGES = {
  expired: ['Invitation expired', 'This invitation has expired. Please ask the Super Admin to send you a new invitation.'],
  revoked: ['Invitation revoked', 'This invitation is no longer valid. Please ask the Super Admin to send you a new invitation.'],
  used: ['Invitation already used', 'This invitation has already been used. If this was you, please sign in.'],
  // Backend returns one generic INVALID_INVITE_TOKEN for unknown, expired,
  // superseded and already-used tokens, so they cannot be told apart here.
  invalid: ['Invitation no longer valid', 'This invitation link is not valid. It may have expired, been revoked, or already been used. Please ask the Super Admin to send you a new invitation.'],
};

export function AcceptInvitePage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const invitedEmail = params.get('email') || '';
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState('');
  const [inviteState, setInviteState] = useState(token ? '' : 'invalid');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    const next = {};
    if (!name.trim()) next.name = 'Name is required';
    if (!password) next.password = 'Password is required';
    else if (password.length < 10) next.password = 'Password must be at least 10 characters.';
    if (!confirm) next.confirm = 'Confirm your password';
    else if (confirm !== password) next.confirm = 'Passwords do not match.';
    setErrors(next); setBanner('');
    if (Object.keys(next).length) return;
    setLoading(true);
    try {
      const data = await acceptInvite({
        token, name: name.trim(), password, confirmPassword: confirm,
      });
      storeEnrolment(data.enrolmentToken, 'support');
      navigate('/setup-2fa');
    } catch (err) {
      if (err.code === 'INVALID_INVITE_TOKEN' || /INVITE/.test(err.code || '')) {
        setInviteState(inviteErrorState(err));
      } else if (err.code === 'EMAIL_EXISTS') {
        setBanner('An account with this email already exists. Please sign in instead.');
      } else if (err.status === 429) {
        setBanner('Too many attempts. Please try again later.');
      } else {
        setBanner(err.message);
      }
    } finally { setLoading(false); }
  }

  if (inviteState) {
    const [title, subtitle] = INVITE_MESSAGES[inviteState];
    return (
      <AuthCard title={title} subtitle={subtitle}>
        <div className="auth-form">
          <Link className="btn" to="/login" style={{ textDecoration: 'none' }}>Go to sign in</Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Accept invitation"
      subtitle="Set your name and password, then set up two-factor authentication.">
      <form className="auth-form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label>Name</label>
          <input value={name} placeholder="Your name" autoComplete="name"
            className={errors.name ? 'invalid' : ''}
            onChange={(e) => setName(e.target.value)} />
          {errors.name ? <div className="error">{errors.name}</div> : null}
        </div>
        {invitedEmail ? (
          <div className="field">
            <label>Email</label>
            <input value={invitedEmail} readOnly disabled aria-readonly="true" />
          </div>
        ) : null}
        <PasswordField label="Password" value={password} onChange={setPassword}
          error={errors.password} placeholder="At least 10 characters" autoComplete="new-password" />
        <PasswordField label="Confirm password" value={confirm} onChange={setConfirm}
          error={errors.confirm} placeholder="Confirm password" autoComplete="new-password" />
        {banner ? <div className="banner">{banner}</div> : null}
        <button className="btn" type="submit" disabled={loading}>
          {loading ? <><span className="spinner" /> Please wait...</> : 'Accept invitation'}
        </button>
      </form>
      <p className="note">Two-factor authentication is required every time you sign in.</p>
    </AuthCard>
  );
}

export function SupportWelcomePage() {
  return (
    <AuthCard title="Welcome to Atrio support"
      subtitle="Your account is ready and two-factor authentication is set up. Sign in with your email, password and authenticator code to continue.">
      <div className="auth-form">
        <Link className="btn" to="/login" style={{ textDecoration: 'none' }}>Sign in</Link>
      </div>
    </AuthCard>
  );
}
