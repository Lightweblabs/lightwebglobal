import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { Menu, X, LogOut, PanelLeftClose, ShieldCheck } from 'lucide-react';
import BrandLogo from '../components/BrandLogo';
import { Topbar } from '../components/UI';
import { sidebarItems, adminItems } from '../lib/data';
import { apiRequest, clearSession, getToken, saveSession } from '../lib/api';

export default function PortalLayout({ admin = false }: { admin?: boolean }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sessionUser, setSessionUser] = useState<any>(() => { try { return JSON.parse(sessionStorage.getItem("lw-user") || "null"); } catch { return null; } });
  const location = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    let active = true;
    const token = getToken();
    if (!token) { navigate(admin ? '/admin/login' : '/login', { replace: true, state: { from: location.pathname } }); return; }
    apiRequest<{user:any}>(admin ? '/admin/session' : '/auth/me', { token })
      .then(result => {
        if (!active) return;
        saveSession(token, result.user);
        setSessionUser(result.user);
        if (admin) {
          const currentItem = adminItems.find(item => item.to === location.pathname);
          const allowedPermissions: string[] = result.user.permissions || [];
          const canAccessCurrent = !currentItem || allowedPermissions.includes("*") || allowedPermissions.includes((currentItem as any).permission);
          if (!canAccessCurrent) {
            const firstAllowed = adminItems.find(item => allowedPermissions.includes("*") || allowedPermissions.includes((item as any).permission));
            navigate(firstAllowed?.to || "/staff/login", { replace: true });
          }
        }
      })
      .catch(() => { if (active) { clearSession(); navigate(admin ? '/admin/login' : '/login', { replace: true, state: { from: location.pathname } }); } });
    return () => { active = false; };
  }, [admin, navigate, location.pathname]);
  const permissions: string[] = sessionUser?.permissions || [];
  const items = admin ? adminItems.filter(item => permissions.includes("*") || permissions.includes((item as any).permission)) : sidebarItems;
  const title = admin ? 'Admin Console' : 'Member Portal';
  const role = sessionUser?.role || sessionStorage.getItem('lw-role') || 'Community Member';
  const name = sessionUser?.fullName || sessionStorage.getItem('lw-name') || (admin ? 'Admin User' : 'Member');
  const activeLabel = items.find(i => i.to === location.pathname)?.label || (admin ? 'Overview' : 'Dashboard');
  return <div className={`portal-shell ${admin ? 'admin-shell' : ''}`}><div className={`portal-sidebar ${drawerOpen ? 'sidebar-open' : ''}`}><div className="sidebar-brand"><BrandLogo/><button className="sidebar-close" onClick={()=>setDrawerOpen(false)} aria-label="Close navigation"><X size={20}/></button></div><div className="sidebar-section-label">WORKSPACE</div><nav className="sidebar-nav">{items.filter(i=>!('investorOnly' in i) || !i.investorOnly || role === 'Investor').map(item=>{const Icon=(Icons as any)[item.icon] || Icons.Circle;return <NavLink key={item.to} to={item.to} end={item.to==='/admin'||item.to==='/app/dashboard'} onClick={()=>setDrawerOpen(false)} className={({isActive})=>`sidebar-link ${isActive?'sidebar-link-active':''}`}><Icon size={18}/><span>{item.label}</span>{item.label==='Applications' && <span className="nav-count">0</span>}</NavLink>})}</nav><div className="sidebar-bottom"><div className="sidebar-help"><span className="help-icon"><ShieldCheck size={17}/></span><div><strong>{admin?'Admin access':'Need a hand?'}</strong><small>{admin?'Manage platform activity':'We are here to help'}</small></div></div><Link to={admin ? '/admin/login' : '/login'} className="sidebar-link logout-link" onClick={()=>{clearSession();setDrawerOpen(false)}}><LogOut size={18}/><span>Sign out</span></Link><div className="sidebar-version">LIGHTWEB GLOBAL <span>·</span> v1.0</div></div></div>{drawerOpen&&<button className="drawer-backdrop" aria-label="Close navigation" onClick={()=>setDrawerOpen(false)}/> }<div className="portal-main"><div className="portal-topline"><button className="mobile-sidebar-toggle" onClick={()=>setDrawerOpen(true)} aria-label="Open navigation"><Menu size={20}/></button><span className="portal-breadcrumb">{title} <span>/</span> {activeLabel}</span><div className="portal-topline-right"><span className="secure-indicator"><span/> Secure workspace</span><PanelLeftClose size={17} className="topline-symbol"/></div></div><Topbar name={name} role={admin ? role : role}/><main className="portal-content"><Outlet/></main><footer className="portal-footer">© {new Date().getFullYear()} Lightweb Global <span>·</span> Built for connection and growth</footer></div></div>;
}
