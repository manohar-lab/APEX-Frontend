// ─────────────────────────────────────────────────────────────
// Sidebar — Compact icon-only navigation
// ─────────────────────────────────────────────────────────────
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Navigation2, Activity, TrafficCone, BarChart3, Settings, Zap
} from 'lucide-react';

const navItems = [
  { id: 'emergency', label: 'Nav', path: '/dashboard', Icon: Navigation2 },
  { id: 'traffic',   label: 'Traffic', path: '/traffic',   Icon: Activity },
  { id: 'signals',   label: 'Signals', path: '/signals',   Icon: TrafficCone },
  { id: 'analytics', label: 'Analytics', path: '/analytics', Icon: BarChart3 },
  { id: 'settings',  label: 'Settings', path: '/settings',  Icon: Settings },
];

const Sidebar: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <aside className="w-14 flex-shrink-0 bg-nav-bg flex flex-col items-center py-3 gap-1">
      {/* Logo */}
      <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center mb-3 flex-shrink-0">
        <Zap size={18} className="text-white" />
      </div>

      {/* Nav items */}
      {navItems.map(({ id, label, path, Icon }) => {
        const isActive = pathname === path || (path === '/dashboard' && pathname === '/');
        return (
          <NavLink key={id} to={path} className="w-full px-1.5">
            <div
              title={label}
              className={`nav-item text-xs ${isActive ? 'nav-item-active' : ''}`}
            >
              <Icon size={18} />
              <span className="text-2xs leading-none">{label}</span>
            </div>
          </NavLink>
        );
      })}

      {/* Status dot at bottom */}
      <div className="mt-auto mb-1 flex flex-col items-center gap-1">
        <div className="w-2 h-2 rounded-full bg-traffic-clear animate-pulse-dot" title="System Online" />
      </div>
    </aside>
  );
};

export default Sidebar;
