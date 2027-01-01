import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { getAccessToken, getRefreshToken } from '../services/api.js';

// Login and registration are for signed-out visitors. Checked once on entry, so
// signing in on the page itself keeps control of where the merchant goes next.
export default function GuestRoute({ children }) {
  const [signedIn] = useState(() => Boolean(getAccessToken() || getRefreshToken()));
  return signedIn ? <Navigate to="/dashboard" replace /> : children;
}
