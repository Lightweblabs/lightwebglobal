import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { ArrowRight, Search, Bell, ChevronDown, Inbox } from 'lucide-react';

export function Button({ children, variant = 'primary', className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: 'primary' | 'secondary' | 'ghost' | 'danger' }) {
  return <button className={`btn btn-${variant} ${className}`} {...props}>{children}</button>;
}
export function PageHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: ReactNode }) {
  return <div className="page-header"><div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h1>{title}</h1>{description && <p className="page-description">{description}</p>}</div>{action && <div className="page-header-action">{action}</div>}</div>;
}
export function Card({ children, className = '', title, subtitle, action }: { children: ReactNode; className?: string; title?: string; subtitle?: string; action?: ReactNode }) {
  return <section className={`card ${className}`}>{(title || subtitle || action) && <div className="card-heading"><div>{title && <h3>{title}</h3>}{subtitle && <p>{subtitle}</p>}</div>{action}</div>}{children}</section>;
}
export function StatCard({ label, value, detail, icon: Icon, tone = 'blue' }: { label: string; value: string; detail?: string; icon: any; tone?: string }) {
  return <div className="stat-card"><div className={`stat-icon tone-${tone}`}><Icon size={20}/></div><div className="stat-copy"><span>{label}</span><strong>{value}</strong>{detail && <small>{detail}</small>}</div></div>;
}
export function StatusBadge({ status }: { status: string }) {
  const tone = ['Active', 'Approved', 'Verified', 'Completed'].includes(status) ? 'success' : ['Under Review', 'Pending', 'Submitted', 'Draft'].includes(status) ? 'warning' : ['Rejected', 'Suspended', 'Failed', 'Action Required'].includes(status) ? 'danger' : 'neutral';
  return <span className={`status-badge status-${tone}`}><span className="status-dot"/>{status}</span>;
}
export function EmptyState({ title = 'Nothing to show yet', description = 'When information becomes available, it will appear here.', icon: Icon = Inbox }: { title?: string; description?: string; icon?: any }) {
  return <div className="empty-state"><span className="empty-icon"><Icon size={23}/></span><h3>{title}</h3><p>{description}</p></div>;
}
export function SearchBox({ placeholder = 'Search anything...' }: { placeholder?: string }) { return <label className="search-box"><Search size={16}/><input placeholder={placeholder} aria-label={placeholder}/></label>; }
export function Topbar({ name = 'Member', role = 'Community Member' }: { name?: string; role?: string }) {
  return <header className="topbar"><div className="topbar-search"><SearchBox/></div><div className="topbar-actions"><button className="icon-button notification-button" aria-label="Notifications"><Bell size={19}/><i/></button><button className="user-menu"><span className="avatar">{name.split(' ').map(s=>s[0]).join('').slice(0,2).toUpperCase()}</span><span className="user-menu-copy"><strong>{name}</strong><small>{role}</small></span><ChevronDown size={15}/></button></div></header>;
}
export function SectionLink({ children, to = '#' }: { children: ReactNode; to?: string }) { return <a className="section-link" href={to}>{children}<ArrowRight size={15}/></a>; }
