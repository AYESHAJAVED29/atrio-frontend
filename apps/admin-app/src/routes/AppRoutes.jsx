import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import CodePage from '../pages/CodePage.jsx';
import {
  AccessDeniedPage, ForgotPasswordPage, HomePage,
  InvitePlaceholderPage, SessionExpiredPage, SetupTwoFactorPage,
} from '../pages/InfoPages.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/two-factor" element={<CodePage mode="totp" />} />
      <Route path="/account-recovery" element={<CodePage mode="recovery" />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/session-expired" element={<SessionExpiredPage />} />
      <Route path="/access-denied" element={<AccessDeniedPage />} />
      <Route path="/setup-2fa" element={<SetupTwoFactorPage />} />
      <Route path="/invite" element={<ProtectedRoute><InvitePlaceholderPage /></ProtectedRoute>} />
      <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
