// Auth guard placeholder: replace with session check against accounts service (RA-04/RA-07).
import { Navigate } from 'react-router-dom';
export default function ProtectedRoute({ children }) {
  const isAuthenticated = false; // TODO: wire to auth session
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
