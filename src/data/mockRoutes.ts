// ============================================================
// APEX — Mock Routes Data
// Replace with: routeService.calculateRoutes(origin, destination)
// ============================================================

import type { Route } from '../types';

export const mockRoutes: Route[] = [
  {
    id: 'route-a',
    label: 'Route A',
    distance: 6.8,
    eta: 12,
    trafficStatus: 'clear',
    predictedDelay: 1,
    signalsCoordinated: 3,
    isRecommended: true,
    segments: [
      { name: 'Richmond Road', length: 1.2, trafficStatus: 'clear' },
      { name: 'Residency Road', length: 2.1, trafficStatus: 'clear' },
      { name: 'MG Road', length: 1.8, trafficStatus: 'slow' },
      { name: 'Bannerghatta Road', length: 1.7, trafficStatus: 'clear' },
    ],
    // SVG path for the Bangalore map
    svgPath: 'M 160 340 L 220 310 L 300 290 L 380 270 L 450 240 L 520 210 L 600 185',
    color: '#2563eb',
    reasoning: [
      'Lowest predicted delay (+1 min)',
      'Avoids heavy congestion at Silk Board',
      '3 traffic signals available for coordination',
      'Emergency route priority enabled',
      'Hospital reachable in approximately 12 minutes',
    ],
  },
  {
    id: 'route-b',
    label: 'Route B',
    distance: 7.4,
    eta: 15,
    trafficStatus: 'moderate',
    predictedDelay: 3,
    signalsCoordinated: 1,
    isRecommended: false,
    segments: [
      { name: 'Richmond Road', length: 1.2, trafficStatus: 'clear' },
      { name: 'Hosur Road', length: 3.2, trafficStatus: 'moderate' },
      { name: 'Langford Road', length: 1.4, trafficStatus: 'slow' },
      { name: 'Bannerghatta Road', length: 1.6, trafficStatus: 'clear' },
    ],
    svgPath: 'M 160 340 L 210 370 L 290 390 L 380 370 L 460 330 L 540 270 L 600 185',
    color: '#f97316',
    reasoning: [],
  },
  {
    id: 'route-c',
    label: 'Route C',
    distance: 6.2,
    eta: 18,
    trafficStatus: 'heavy',
    predictedDelay: 8,
    signalsCoordinated: 0,
    isRecommended: false,
    segments: [
      { name: 'Hosur Road', length: 2.8, trafficStatus: 'heavy' },
      { name: 'Silk Board Junction', length: 0.5, trafficStatus: 'critical' },
      { name: 'BTM Layout', length: 1.6, trafficStatus: 'heavy' },
      { name: 'Bannerghatta Road', length: 1.3, trafficStatus: 'moderate' },
    ],
    svgPath: 'M 160 340 L 250 400 L 340 430 L 420 410 L 510 360 L 570 280 L 600 185',
    color: '#ef4444',
    reasoning: [],
  },
];

export const recommendedRoute = mockRoutes[0];
