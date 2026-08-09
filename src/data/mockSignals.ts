// ============================================================
// APEX — Mock Traffic Signals Data
// Replace with: signalService.getSignalStatus(routeId)
// ============================================================

import type { TrafficSignal } from '../types';

export const mockSignals: TrafficSignal[] = [
  {
    id: 'signal-1',
    name: 'Richmond Road Junction',
    distance: 420,
    estimatedArrival: 52,
    currentSignal: 'red',
    emergencyStatus: 'preparing',
    svgPosition: { x: 220, y: 308 },
    timelineSteps: [
      { id: 'req-sent', label: 'Request Sent', completed: true, active: false },
      { id: 'received', label: 'Traffic System Received Request', completed: true, active: false },
      { id: 'preparing', label: 'Signal Preparing', completed: false, active: true },
      { id: 'approaching', label: 'Ambulance Approaching', completed: false, active: false },
      { id: 'cleared', label: 'Road Cleared', completed: false, active: false },
      { id: 'restored', label: 'Signal Restored', completed: false, active: false },
    ],
  },
  {
    id: 'signal-2',
    name: 'Residency Road Signal',
    distance: 850,
    estimatedArrival: 105,
    currentSignal: 'green',
    emergencyStatus: 'ready',
    svgPosition: { x: 310, y: 278 },
    timelineSteps: [
      { id: 'req-sent', label: 'Request Sent', completed: true, active: false },
      { id: 'received', label: 'Traffic System Received Request', completed: false, active: false },
      { id: 'preparing', label: 'Signal Preparing', completed: false, active: false },
      { id: 'approaching', label: 'Ambulance Approaching', completed: false, active: false },
      { id: 'cleared', label: 'Road Cleared', completed: false, active: false },
      { id: 'restored', label: 'Signal Restored', completed: false, active: false },
    ],
  },
  {
    id: 'signal-3',
    name: 'MG Road Intersection',
    distance: 1400,
    estimatedArrival: 172,
    currentSignal: 'green',
    emergencyStatus: 'ready',
    svgPosition: { x: 420, y: 245 },
    timelineSteps: [
      { id: 'req-sent', label: 'Request Sent', completed: false, active: false },
      { id: 'received', label: 'Traffic System Received Request', completed: false, active: false },
      { id: 'preparing', label: 'Signal Preparing', completed: false, active: false },
      { id: 'approaching', label: 'Ambulance Approaching', completed: false, active: false },
      { id: 'cleared', label: 'Road Cleared', completed: false, active: false },
      { id: 'restored', label: 'Signal Restored', completed: false, active: false },
    ],
  },
  {
    id: 'signal-4',
    name: 'Bannerghatta Road Signal',
    distance: 2100,
    estimatedArrival: 258,
    currentSignal: 'red',
    emergencyStatus: 'blocked',
    svgPosition: { x: 560, y: 205 },
    timelineSteps: [
      { id: 'req-sent', label: 'Request Sent', completed: false, active: false },
      { id: 'received', label: 'Traffic System Received Request', completed: false, active: false },
      { id: 'preparing', label: 'Signal Preparing', completed: false, active: false },
      { id: 'approaching', label: 'Ambulance Approaching', completed: false, active: false },
      { id: 'cleared', label: 'Road Cleared', completed: false, active: false },
      { id: 'restored', label: 'Signal Restored', completed: false, active: false },
    ],
  },
];
