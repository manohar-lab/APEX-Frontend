// ─────────────────────────────────────────────────────────────
// NotificationDrawer — Clean dropdown popover
// ─────────────────────────────────────────────────────────────
import React from 'react';
import { X } from 'lucide-react';
import type { Notification } from '../../types';
import { formatTimestamp } from '../../utils/formatters';

interface NotificationDrawerProps {
  notifications: Notification[];
  isOpen: boolean;
  onClose: () => void;
  onMarkRead: (id: string) => void;
}

const typeColor: Record<string, string> = {
  emergency: 'bg-emergency-bg text-emergency',
  congestion: 'bg-amber-50 text-amber-600',
  signal:    'bg-blue-50 text-blue-600',
  route:     'bg-green-50 text-green-700',
  hospital:  'bg-purple-50 text-purple-600',
  system:    'bg-gray-100 text-gray-500',
};

const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  notifications, isOpen, onClose, onMarkRead,
}) => {
  if (!isOpen) return null;
  const recent = notifications.slice(0, 5);
  const unread = notifications.filter(n => !n.read).length;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="fixed right-4 top-14 z-50 w-72 slide-in-right">
        <div className="float-card-lg overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-app-border">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-app-text">Notifications</span>
              {unread > 0 && (
                <span className="text-2xs font-bold bg-emergency text-white px-1.5 py-0.5 rounded-full">
                  {unread} new
                </span>
              )}
            </div>
            <button onClick={onClose} className="btn-icon w-7 h-7">
              <X size={14} />
            </button>
          </div>

          {/* List */}
          <div className="divide-y divide-app-border max-h-80 overflow-y-auto">
            {recent.map(n => (
              <div
                key={n.id}
                className={`px-4 py-3 cursor-pointer hover:bg-app-bg transition-colors ${!n.read ? 'bg-primary-bg/30' : ''}`}
                onClick={() => onMarkRead(n.id)}
              >
                <div className="flex gap-3 items-start">
                  <span className={`text-xs w-6 h-6 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 ${typeColor[n.type] ?? typeColor.system}`}>
                    {n.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-semibold text-app-text truncate">{n.title}</p>
                      {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />}
                    </div>
                    <p className="text-xs text-app-muted mt-0.5 leading-snug line-clamp-2">{n.message}</p>
                    <p className="text-2xs text-app-muted/60 mt-1">{formatTimestamp(n.timestamp)}</p>
                  </div>
                </div>
              </div>
            ))}
            {notifications.length === 0 && (
              <p className="text-center text-xs text-app-muted py-6">No notifications</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default NotificationDrawer;
