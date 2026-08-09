// ============================================================
// Sidebar — Left navigation sidebar
// ============================================================
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Navigation2, Activity, TrafficCone, BarChart3,
  Settings, Zap, Radio
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: React.ReactNode;
  badge?: string;
}

const navItems: NavItem[] = [
  {
    id: 'emergency',
    label: 'Emergency Navigation',
    path: '/dashboard',
    icon: <Navigation2 size={18} />,
    badge: 'LIVE',
  },
  {
    id: 'traffic',
    label: 'Traffic Intelligence',
    path: '/traffic',
    icon: <Activity size={18} />,
  },
  {
    id: 'signals',
    label: 'Signal Coordination',
    path: '/signals',
    icon: <TrafficCone size={18} />,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    path: '/analytics',
    icon: <BarChart3 size={18} />,
  },
  {
    id: 'settings',
    label: 'Settings',
    path: '/settings',
    icon: <Settings size={18} />,
  },
];

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="w-[220px] flex-shrink-0 bg-navy-900 border-r border-surface-border flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-surface-border">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-apex-blue rounded-lg flex items-center justify-center flex-shrink-0 shadow-blue-glow">
            <Zap size={20} className="text-white" />
          </div>
          <div>
            <div className="text-xl font-black text-white tracking-wide leading-none">APEX</div>
            <div className="text-[9px] text-slate-500 uppercase tracking-[0.12em] leading-none mt-0.5">
              Emergency Routing
            </div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="section-label px-2 mb-3">Navigation</p>
        {navItems.slice(0, 4).map(item => {
          const isActive = location.pathname === item.path ||
            (item.path === '/dashboard' && location.pathname === '/');
          return (
            <NavLink key={item.id} to={item.path}>
              <div className={isActive ? 'nav-item-active' : 'nav-item'}>
                <span className={isActive ? 'text-white' : 'text-slate-500'}>{item.icon}</span>
                <span className="flex-1 text-[13px]">{item.label}</span>
                {item.badge && (
                  <span className="text-[9px] bg-emergency-red text-white font-bold px-1.5 py-0.5 rounded-full tracking-wider">
                    {item.badge}
                  </span>
                )}
              </div>
            </NavLink>
          );
        })}

        <p className="section-label px-2 mt-4 mb-3">System</p>
        {navItems.slice(4).map(item => {
          const isActive = location.pathname === item.path;
          return (
            <NavLink key={item.id} to={item.path}>
              <div className={isActive ? 'nav-item-active' : 'nav-item'}>
                <span className={isActive ? 'text-white' : 'text-slate-500'}>{item.icon}</span>
                <span className="text-[13px]">{item.label}</span>
              </div>
            </NavLink>
          );
        })}
      </nav>

      {/* System Status */}
      <div className="px-4 py-4 border-t border-surface-border">
        <div className="apex-card p-3 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-500 uppercase tracking-wide">System Status</span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-traffic-clear animate-pulse" />
              <span className="text-[10px] text-traffic-clear font-semibold">ONLINE</span>
            </span>
          </div>
          <div className="space-y-1.5">
            {[
              { label: 'Route Engine', ok: true },
              { label: 'ML Prediction', ok: true },
              { label: 'Signal Control', ok: true },
            ].map(({ label, ok }) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-[11px] text-slate-500">{label}</span>
                <span className={`text-[10px] font-medium ${ok ? 'text-traffic-clear' : 'text-emergency-red'}`}>
                  {ok ? '✓' : '✗'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Demo Mode Label */}
        <div className="mt-3 flex items-center justify-center">
          <span className="demo-badge">
            <Radio size={8} />
            Demo Mode
          </span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
