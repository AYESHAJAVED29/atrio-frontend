import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import CodePage from '../pages/CodePage.jsx';
import InvitePage from '../pages/InvitePage.jsx';
import {
  AccessDeniedPage, ForgotPasswordPage, HomePage,
  SessionExpiredPage,
} from '../pages/InfoPages.jsx';
import {
  AcceptInvitePage, EnterSetupCodePage, RecoveryCodesPage,
  SetupTwoFactorPage, SupportWelcomePage,
} from '../pages/SetupPages.jsx';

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
      <Route path="/setup-2fa/code" element={<EnterSetupCodePage />} />
      <Route path="/recovery-codes" element={<RecoveryCodesPage />} />
      <Route path="/accept-invite" element={<AcceptInvitePage />} />
      {/* The invitation email links to this path. */}
      <Route path="/support/accept-invite" element={<AcceptInvitePage />} />
      <Route path="/welcome" element={<SupportWelcomePage />} />
      <Route path="/invite" element={<ProtectedRoute><InvitePage /></ProtectedRoute>} />
      <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
