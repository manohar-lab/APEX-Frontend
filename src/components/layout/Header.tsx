// ─────────────────────────────────────────────────────────────
// Header — Minimal top bar
// ─────────────────────────────────────────────────────────────
import React, { useState, useEffect } from 'react';
import { Bell, User, Radio } from 'lucide-react';
import { getCurrentTime } from '../../utils/formatters';
import type { Notification } from '../../types';

interface HeaderProps {
  notifications: Notification[];
  onOpenNotifications: () => void;
  isEmergencyActive: boolean;
}

const Header: React.FC<HeaderProps> = ({ notifications, onOpenNotifications, isEmergencyActive }) => {
  const [time, setTime] = useState(getCurrentTime());
  const unread = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const t = setInterval(() => setTime(getCurrentTime()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="h-12 bg-white border-b border-app-border flex items-center px-4 gap-3 flex-shrink-0 z-30">
      {/* App name */}
      <span className="text-md font-bold text-app-text tracking-tight mr-1">APEX</span>

      {/* Emergency indicator */}
      {isEmergencyActive && (
        <div className="flex items-center gap-1.5 bg-emergency-bg border border-emergency-bg-border rounded-full px-2.5 py-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emergency animate-pulse-dot" />
          <span className="text-xs font-semibold text-emergency">Emergency Active</span>
        </div>
      )}

      {/* Live badge */}
      <div className="flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-traffic-clear animate-pulse-dot" />
        <span className="text-xs font-medium text-traffic-clear">LIVE</span>
      </div>

      <div className="flex-1" />

      {/* Time */}
      <span className="text-xs font-mono text-app-muted tabular-nums">{time}</span>

      {/* AMB ID */}
      <div className="flex items-center gap-1.5 bg-primary-bg rounded-full px-2.5 py-1">
        <Radio size={11} className="text-primary" />
        <span className="text-xs font-semibold text-primary">AMB-102</span>
      </div>

      {/* Notifications */}
      <button
        id="notification-bell"
        onClick={onOpenNotifications}
        className="btn-icon relative"
      >
        <Bell size={17} />
        {unread > 0 && (
          <span className="absolute top-1 right-1 w-3.5 h-3.5 rounded-full bg-emergency text-white text-2xs font-bold flex items-center justify-center leading-none">
            {unread > 9 ? '9+' : unread}
          </span>
        )}
      </button>

      {/* Profile */}
      <button className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
        <User size={14} className="text-white" />
      </button>
    </header>
  );
};

export default Header;
