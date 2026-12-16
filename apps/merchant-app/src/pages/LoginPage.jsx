import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { apiFetch, storeTokens } from '../services/api.js';

// S1-22 / RA-04 (AAECSB-14): merchant login form. Generic error only,
// so the form never reveals whether an email is registered.
export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  function validate() {
    const next = {};
    if (!form.email.trim()) next.email = 'Email is required.';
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
      navigate('/', { replace: true });
    } catch {
      setSubmitError('Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main>
      <h1>Log in to Atrio</h1>
      {location.state?.registered && (
        <p>Account created. Please verify your email, then log in.</p>
      )}
      <form onSubmit={onSubmit} noValidate>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={set('email')}
            autoComplete="email"
          />
          {errors.email && <p role="alert">{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            value={form.password}
            onChange={set('password')}
            autoComplete="current-password"
          />
          {errors.password && <p role="alert">{errors.password}</p>}
        </div>
        {submitError && <p role="alert">{submitError}</p>}
        <button type="submit" disabled={submitting}>
          {submitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>
      <p>
        New to Atrio? <Link to="/register">Create an account</Link>
      </p>
    </main>
  );
}
