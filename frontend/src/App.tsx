import { useState, type FormEvent } from "react";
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
import { apiRequest, saveSession } from "./lib/api";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [challenge, setChallenge] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      if (!challenge) {
        const result = await apiRequest<{message:string;challengeRequired:boolean;developmentCode?:string}>("/admin/login", { method:"POST", body:JSON.stringify({email,password}) });
        setChallenge(true); setMessage(result.message + (result.developmentCode ? ` Development code: ${result.developmentCode}` : ""));
      } else {
        const result = await apiRequest<{token:string;user:any}>("/admin/verify-otp", { method:"POST", body:JSON.stringify({email,code}) });
        saveSession(result.token, result.user); window.location.assign("/admin");
      }
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to sign in."); }
    finally { setBusy(false); }
  }
  return <div className="admin-login-page"><form className="admin-login-card" onSubmit={submit}>
    <div className="admin-login-icon"><ShieldIcon /></div><span className="eyebrow">RESTRICTED ACCESS</span><h1>Admin sign in</h1>
    <p>Sign in with your provisioned administrator account. A one-time code is required for every sign-in.</p>
    <label>Email address<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} disabled={challenge}/></label>
    {!challenge ? <label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></label> : <label>6-digit verification code<input inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required value={code} onChange={e=>setCode(e.target.value)}/></label>}
    {error && <div className="inline-alert" role="alert">{error}</div>}{message && <div className="inline-alert" role="status">{message}</div>}
    <button className="btn btn-primary btn-block" type="submit" disabled={busy}>{busy ? "Please wait…" : challenge ? "Verify and continue" : "Continue"}</button>
    {challenge && <button className="btn btn-secondary btn-block" type="button" onClick={()=>{setChallenge(false);setCode("");setMessage("");}}>Back</button>}
    <a href="/login" className="back-link">Back to member login</a><a href="/staff/login" className="back-link">Staff sign in</a>
  </form></div>;
}
function StaffLogin() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  async function submit(event: FormEvent) { event.preventDefault(); setBusy(true); setError(""); try { const result=await apiRequest<{token:string;user:any}>("/admin/staff/login",{method:"POST",body:JSON.stringify({email,password})}); saveSession(result.token,result.user); window.location.assign("/admin"); } catch(e) { setError(e instanceof Error?e.message:"Unable to sign in."); } finally { setBusy(false); } }
  return <div className="admin-login-page"><form className="admin-login-card" onSubmit={submit}><div className="admin-login-icon"><ShieldIcon /></div><span className="eyebrow">STAFF ACCESS</span><h1>Staff sign in</h1><p>Only staff members who have verified their email and received Admin approval can access the workspace.</p><label>Email address<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)}/></label>{error&&<div className="inline-alert" role="alert">{error}</div>}<button className="btn btn-primary btn-block" type="submit" disabled={busy}>{busy?"Please wait…":"Sign in"}</button><a href="/admin/login" className="back-link">Administrator sign in</a><a href="/login" className="back-link">Member login</a></form></div>;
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
      <Route path="/staff/login" element={<StaffLogin />} />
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
