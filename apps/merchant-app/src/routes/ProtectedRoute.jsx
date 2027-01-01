import { Navigate, useLocation } from 'react-router-dom';
import { getAccessToken, getRefreshToken } from '../services/api.js';
// Signed in = an access token, or a refresh token the API client can rotate
// on the first 401. Otherwise go to login, remembering the destination.
export default function ProtectedRoute({ children }) {
  const location = useLocation();
  if (getAccessToken() || getRefreshToken()) return children;
  return <Navigate to="/login" replace state={{ from: location.pathname }} />;
}
