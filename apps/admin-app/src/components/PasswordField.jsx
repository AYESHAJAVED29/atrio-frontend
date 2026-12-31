import { useState } from 'react';
import eyeIcon from '../assets/eye-icon.svg';

export default function PasswordField({ label, value, onChange, error, placeholder, autoComplete = 'current-password' }) {
  const [show, setShow] = useState(false);
  return (
    <div className="field">
      <label>{label}</label>
      <div className="password-wrap">
        <input
          type={show ? 'text' : 'password'}
          value={value}
          placeholder={placeholder}
          className={error ? 'invalid' : ''}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
        />
        <button type="button" className="eye-btn" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow((s) => !s)}>
          <img src={eyeIcon} alt="" />
        </button>
      </div>
      {error ? <div className="error">{error}</div> : null}
    </div>
  );
}
