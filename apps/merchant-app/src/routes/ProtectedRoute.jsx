import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import PageLoader from '../components/PageLoader.jsx';
import { apiFetch, clearTokens, getAccessToken, getRefreshToken } from '../services/api.js';

// A stored token is not proof of a session, so ask the server before showing a
// protected screen. If the server cannot be reached, the screen is shown and
// reports its own error; no data is available without a valid session anyway.
export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const hasToken = Boolean(getAccessToken() || getRefreshToken());
  const [state, setState] = useState('checking');

  useEffect(() => {
    if (!hasToken) return undefined;
    let active = true;
    apiFetch('/api/auth/me')
      .then(() => active && setState('ok'))
      .catch((err) => {
        if (!active) return;
        if (err.status === 401 || err.status === 403) {
          clearTokens();
          setState('denied');
        } else setState('ok');
      });
    return () => {
      active = false;
    };
  }, [hasToken]);

  if (!hasToken || state === 'denied') {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return state === 'ok' ? children : <PageLoader />;
}
