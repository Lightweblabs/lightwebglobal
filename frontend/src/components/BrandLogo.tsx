import { Link } from 'react-router-dom';
import { Orbit } from 'lucide-react';

type Props = { light?: boolean; compact?: boolean; to?: string };
export default function BrandLogo({ light = true, compact = false, to = '/' }: Props) {
  return <Link to={to} className={`brand-logo ${light ? 'brand-logo-light' : 'brand-logo-dark'} ${compact ? 'brand-logo-compact' : ''}`} aria-label="Lightweb Global home">
    <span className="brand-mark"><img src="/logo.png" alt="" onError={(e) => { e.currentTarget.style.display = 'none'; }} /><Orbit className="brand-fallback" size={28} strokeWidth={1.8} /></span>
    {!compact && <span className="brand-wordmark"><strong>Lightweb</strong><strong>Global</strong></span>}
  </Link>;
}
