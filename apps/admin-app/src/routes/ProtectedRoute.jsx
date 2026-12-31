import { Navigate } from 'react-router-dom';
import { getAdminAccessToken } from '../services/api.js';

export default function ProtectedRoute({ children }) {
  return getAdminAccessToken() ? children : <Navigate to="/session-expired" replace />;
}
