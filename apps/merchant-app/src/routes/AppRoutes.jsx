import { Routes, Route } from 'react-router-dom';
import MarketingHomePage from '../pages/marketing/HomePage.jsx';
import AboutPage from '../pages/marketing/AboutPage.jsx';
import PricingPage from '../pages/marketing/PricingPage.jsx';
import HelpPage from '../pages/marketing/HelpPage.jsx';
import LoginPage from '../pages/LoginPage.jsx';
import RegisterPage from '../pages/RegisterPage.jsx';
import ForgotPasswordPage from '../pages/ForgotPasswordPage.jsx';
import ResetPasswordPage from '../pages/ResetPasswordPage.jsx';
import ActiveSessionsPage from '../pages/ActiveSessionsPage.jsx';
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/active-sessions" element={<ActiveSessionsPage />} />
      <Route path="/" element={<MarketingHomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/help" element={<HelpPage />} />
    </Routes>
  );
}
