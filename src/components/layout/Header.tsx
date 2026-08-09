// ============================================================
// Header — Top application header bar
// ============================================================
import React, { useState, useEffect } from 'react';
import { Bell, User, AlertCircle, Wifi } from 'lucide-react';
import { getCurrentTime, getCurrentDate } from '../../utils/formatters';
import type { Notification } from '../../types';

interface HeaderProps {
  notifications: Notification[];
  onOpenNotifications: () => void;
  isEmergencyActive: boolean;
}

const Header: React.FC<HeaderProps> = ({
  notifications,
  onOpenNotifications,
  isEmergencyActive,
}) => {
  const [time, setTime] = useState(getCurrentTime());
  const [date] = useState(getCurrentDate());
  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const timer = setInterval(() => setTime(getCurrentTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-14 bg-navy-900 border-b border-surface-border flex items-center px-6 gap-4 flex-shrink-0">
      {/* Left — Emergency indicator */}
      <div className="flex items-center gap-3">
        {isEmergencyActive && (
          <div className="flex items-center gap-2 bg-emergency-red/10 border border-emergency-red/30 rounded-lg px-3 py-1.5 animate-pulse-emergency">
            <AlertCircle size={14} className="text-emergency-red" />
            <span className="text-xs font-bold text-emergency-red uppercase tracking-wider">
              Emergency Active
            </span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-traffic-clear animate-pulse" />
          <span className="text-xs text-traffic-clear font-semibold uppercase tracking-wider">Live</span>
        </div>
      </div>

      {/* Center — Spacer */}
      <div className="flex-1" />

      {/* Right — Info row */}
      <div className="flex items-center gap-5">
        {/* Time */}
        <div className="text-right">
          <div className="text-sm font-semibold text-white tabular-nums font-mono">{time}</div>
          <div className="text-[10px] text-slate-500">{date}</div>
        </div>

        {/* Ambulance ID */}
        <div className="flex items-center gap-2 bg-navy-800 border border-surface-border rounded-lg px-3 py-1.5">
          <Wifi size={12} className="text-apex-blue-bright" />
          <span className="text-xs font-bold text-white">AMB-102</span>
        </div>

        {/* Notifications */}
        <button
          id="notification-bell"
          onClick={onOpenNotifications}
          className="relative w-9 h-9 rounded-lg bg-navy-800 border border-surface-border hover:border-apex-blue/40 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
        >
          <Bell size={16} />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emergency-red text-white text-[9px] font-bold flex items-center justify-center">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>

        {/* Profile */}
        <button className="w-9 h-9 rounded-lg bg-apex-blue/20 border border-apex-blue/30 flex items-center justify-center text-apex-blue-bright hover:bg-apex-blue/30 transition-colors">
          <User size={16} />
        </button>
      </div>
    </header>
  );
};

export default Header;
