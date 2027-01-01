import { Navigate } from 'react-router-dom';
import { getAdminAccessToken } from '../services/api.js';

// Signed in = access token present, or a refresh token the API client can
// rotate on the first 401.
export default function ProtectedRoute({ children }) {
  const signedIn = getAdminAccessToken() ||
    localStorage.getItem('atrio_admin_refresh_token');
  return signedIn ? children : <Navigate to="/session-expired" replace />;
}
