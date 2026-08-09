// ============================================================
// APEX — Mock Notifications Data
// Replace with: notificationService.getNotifications()
// ============================================================

import type { Notification } from '../types';

let notifId = 0;
const id = () => `notif-${++notifId}`;

export const mockNotifications: Notification[] = [
  {
    id: id(),
    type: 'emergency',
    title: 'Emergency Route Activated',
    message: 'Emergency route to Apollo Hospitals is now active. AMB-102 is en route.',
    timestamp: new Date(Date.now() - 120000),
    read: false,
    icon: '🚨',
  },
  {
    id: id(),
    type: 'signal',
    title: 'Signal Priority Requested',
    message: 'Emergency priority requested at Richmond Road Junction (420m ahead).',
    timestamp: new Date(Date.now() - 90000),
    read: false,
    icon: '🚦',
  },
  {
    id: id(),
    type: 'congestion',
    title: 'Congestion Detected',
    message: 'Heavy congestion predicted at Silk Board Junction. Route A avoids this area.',
    timestamp: new Date(Date.now() - 60000),
    read: false,
    icon: '🧠',
  },
  {
    id: id(),
    type: 'route',
    title: 'Route Optimized',
    message: 'APEX selected Route A — lowest predicted delay of +1 min. ETA: 12 minutes.',
    timestamp: new Date(Date.now() - 45000),
    read: true,
    icon: '🔄',
  },
  {
    id: id(),
    type: 'signal',
    title: 'Signal Cleared',
    message: 'Richmond Road Junction signal cleared. Road prepared for ambulance passage.',
    timestamp: new Date(Date.now() - 20000),
    read: true,
    icon: '✓',
  },
  {
    id: id(),
    type: 'hospital',
    title: 'Hospital Destination Confirmed',
    message: 'Apollo Hospitals confirmed as destination. Emergency team on standby.',
    timestamp: new Date(Date.now() - 10000),
    read: true,
    icon: '🏥',
  },
];

export const createNotification = (
  type: Notification['type'],
  title: string,
  message: string,
  icon: string
): Notification => ({
  id: id(),
  type,
  title,
  message,
  timestamp: new Date(),
  read: false,
  icon,
});
