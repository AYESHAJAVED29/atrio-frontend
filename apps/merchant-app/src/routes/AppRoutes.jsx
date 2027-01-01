import { Routes, Route, Navigate } from 'react-router-dom';
import MarketingHomePage from '../pages/marketing/HomePage.jsx';
import AboutPage from '../pages/marketing/AboutPage.jsx';
import PricingPage from '../pages/marketing/PricingPage.jsx';
import HelpPage from '../pages/marketing/HelpPage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import ForgotPasswordPage from '../pages/ForgotPasswordPage.jsx';
import ResetPasswordPage from '../pages/ResetPasswordPage.jsx';
import ActiveSessionsPage from '../pages/ActiveSessionsPage.jsx';
import VerifyEmailPage from '../pages/VerifyEmailPage.jsx';
import GoogleCallbackPage from '../pages/GoogleCallbackPage.jsx';
import DashboardPage from '../pages/DashboardPage.jsx';
import ProtectedRoute from './ProtectedRoute.jsx';
import GuestRoute from './GuestRoute.jsx';
import InfoPage from '../pages/InfoPage.jsx';
import INFO_PAGES from '../pages/infoContent.js';
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />
      <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/auth/google/callback" element={<GoogleCallbackPage />} />
      <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/active-sessions" element={<ProtectedRoute><ActiveSessionsPage /></ProtectedRoute>} />
      <Route path="/" element={<MarketingHomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/help" element={<HelpPage />} />
      {Object.keys(INFO_PAGES).map((page) => (
        <Route key={page} path={`/${page}`} element={<InfoPage page={page} />} />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
