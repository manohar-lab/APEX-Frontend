// ─────────────────────────────────────────────────────────────
// AppLayout — Clean shell: slim sidebar + white header + content
// ─────────────────────────────────────────────────────────────
import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import NotificationDrawer from '../common/NotificationDrawer';
import { mockNotifications } from '../../data/mockNotifications';
import type { Notification } from '../../types';

interface AppLayoutProps {
  isEmergencyActive: boolean;
}

const AppLayout: React.FC<AppLayoutProps> = ({ isEmergencyActive }) => {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [notifOpen, setNotifOpen] = useState(false);

  const handleMarkRead = (id: string) =>
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ background: '#111827' }}>
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <Header
          notifications={notifications}
          onOpenNotifications={() => setNotifOpen(v => !v)}
          isEmergencyActive={isEmergencyActive}
        />
        {/* Content area — full height, no padding, overflow hidden for map pages */}
        <main className="flex-1 min-h-0 flex overflow-hidden relative">
          <Outlet />
          <NotificationDrawer
            notifications={notifications}
            isOpen={notifOpen}
            onClose={() => setNotifOpen(false)}
            onMarkRead={handleMarkRead}
          />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
