import { PrivacyPolicyPage, TermsPage } from "./pages/LegalPages";
import { Navigate, Route, Routes } from "react-router-dom";
import PublicLayout from "./layouts/PublicLayout";
import PortalLayout from "./layouts/PortalLayout";
import {
  HomePage,
  PublicInfoPage,
  AuthPage,
  RegistrationPage,
  DashboardPage,
  ProfilePage,
  MemberListPage,
  LigapAppPage,
  SettingsPage,
  NotificationsPage,
  AdminOverviewPage,
  AdminTablePage,
  AdminReportsPage,
  AdminSettingsPage,
} from "./pages/Pages";
import AboutPage from "./pages/AboutPage";

function AdminLogin() {
  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-icon">
          <ShieldIcon />
        </div>
        <span className="eyebrow">RESTRICTED ACCESS</span>
        <h1>Admin sign in</h1>
        <p>
          Administrative access requires an approved staff account and verified
          company email.
        </p>
        <div className="inline-alert">
          Admin authentication is not enabled until staff provisioning and email
          verification are configured.
        </div>
        <a href="/login" className="back-link">
          Back to member login
        </a>
      </div>
    </div>
  );
}
function ShieldIcon() {
  return <span className="shield-emoji">✦</span>;
}
export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/community" element={<PublicInfoPage />} />
        <Route path="/investors" element={<PublicInfoPage />} />
        <Route path="/ligap" element={<PublicInfoPage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
      </Route>
      <Route path="/login" element={<AuthPage />} />
      <Route path="/forgot-password" element={<AuthPage mode="forgot" />} />
      <Route path="/reset-password" element={<AuthPage mode="reset" />} />
      <Route
        path="/register/account-type"
        element={<RegistrationPage step={1} />}
      />
      <Route
        path="/register/personal-details"
        element={<RegistrationPage step={2} />}
      />
      <Route
        path="/register/investor-details"
        element={<RegistrationPage step={3} />}
      />
      <Route
        path="/register/verification"
        element={<RegistrationPage step={4} />}
      />
      <Route path="/register/consent" element={<RegistrationPage step={5} />} />
      <Route path="/register/success" element={<RegistrationPage step={6} />} />
      <Route element={<PortalLayout />}>
        <Route path="/app" element={<Navigate to="/app/dashboard" replace />} />
        <Route path="/app/dashboard" element={<DashboardPage />} />
        <Route path="/app/profile" element={<ProfilePage />} />
        <Route path="/app/investments" element={<MemberListPage />} />
        <Route path="/app/community" element={<MemberListPage />} />
        <Route path="/app/documents" element={<MemberListPage />} />
        <Route path="/app/ligap" element={<LigapAppPage />} />
        <Route path="/app/settings" element={<SettingsPage />} />
        <Route path="/app/notifications" element={<NotificationsPage />} />
      </Route>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route element={<PortalLayout admin />}>
        <Route path="/admin" element={<AdminOverviewPage />} />
        <Route path="/admin/members" element={<AdminTablePage />} />
        <Route path="/admin/applications" element={<AdminTablePage />} />
        <Route path="/admin/investments" element={<AdminTablePage />} />
        <Route path="/admin/documents" element={<AdminTablePage />} />
        <Route path="/admin/reports" element={<AdminReportsPage />} />
        <Route path="/admin/staff" element={<AdminTablePage />} />
        <Route path="/admin/audit" element={<AdminTablePage />} />
        <Route path="/admin/settings" element={<AdminSettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
