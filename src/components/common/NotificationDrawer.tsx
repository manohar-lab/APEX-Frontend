// ============================================================
// NotificationDrawer — Slide-in notification panel
// ============================================================
import React from 'react';
import { X, Bell } from 'lucide-react';
import type { Notification } from '../../types';
import { formatTimestamp } from '../../utils/formatters';

interface NotificationDrawerProps {
  notifications: Notification[];
  isOpen: boolean;
  onClose: () => void;
  onMarkRead: (id: string) => void;
}

const typeColors: Record<string, string> = {
  emergency: 'bg-red-500/10 border-red-500/30 text-red-400',
  congestion: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
  signal: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
  route: 'bg-green-500/10 border-green-500/30 text-green-400',
  hospital: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
  system: 'bg-slate-500/10 border-slate-500/30 text-slate-400',
};

const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  notifications, isOpen, onClose, onMarkRead,
}) => {
  const unreadCount = notifications.filter(n => !n.read).length;

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="fixed right-4 top-16 z-50 w-80 animate-slide-in-right">
        <div className="apex-card-elevated overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-surface-border">
            <div className="flex items-center gap-2">
              <Bell size={16} className="text-slate-400" />
              <span className="text-sm font-semibold text-white">Notifications</span>
              {unreadCount > 0 && (
                <span className="bg-emergency-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {unreadCount}
                </span>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* List */}
          <div className="max-h-96 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="py-8 text-center text-slate-500 text-sm">
                No notifications
              </div>
            ) : (
              notifications.map(notif => (
                <div
                  key={notif.id}
                  className={`px-4 py-3 border-b border-surface-border/50 cursor-pointer hover:bg-navy-700 transition-colors ${!notif.read ? 'bg-apex-blue/5' : ''}`}
                  onClick={() => onMarkRead(notif.id)}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 text-sm w-7 h-7 rounded-md border flex items-center justify-center flex-shrink-0 ${typeColors[notif.type]}`}
                    >
                      {notif.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-semibold text-white truncate">{notif.title}</span>
                        {!notif.read && (
                          <span className="w-1.5 h-1.5 rounded-full bg-apex-blue-bright flex-shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{notif.message}</p>
                      <span className="text-[10px] text-slate-600 mt-1 block">
                        {formatTimestamp(notif.timestamp)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default NotificationDrawer;
