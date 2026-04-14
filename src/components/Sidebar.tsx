import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, Megaphone, FileText,
  CalendarCheck, CreditCard, Settings, GraduationCap
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/leads',     icon: Users,           label: 'Leads' },
  { path: '/campaigns', icon: Megaphone,        label: 'Campaigns' },
  { path: '/forms',     icon: FileText,         label: 'Forms' },
  { path: '/appointments', icon: CalendarCheck, label: 'Appointments' },
  { path: '/payments',  icon: CreditCard,       label: 'Payments' },
  { path: '/settings',  icon: Settings,         label: 'Settings' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <GraduationCap size={22} />
        </div>
        <div className="sidebar-logo-text">
          <span className="sidebar-brand">AdmitEase</span>
          <span className="sidebar-tagline">Admin Panel</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={18} strokeWidth={2} />
            <span>{label}</span>
            {location.pathname === path && <div className="sidebar-active-dot" />}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-school-badge">
          <div className="sidebar-school-avatar">SV</div>
          <div className="sidebar-school-info">
            <span className="sidebar-school-name">Sri Vidya School</span>
            <span className="sidebar-school-plan">Pro Plan</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
