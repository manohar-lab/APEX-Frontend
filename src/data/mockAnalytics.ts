// ============================================================
// APEX — Mock Analytics Data
// Replace with: analyticsService.getDashboardMetrics()
// ============================================================

import type { KPIMetric, ChartDataPoint } from '../types';

export const mockKPIMetrics: KPIMetric[] = [
  {
    id: 'eta-reduction',
    label: 'Average ETA Reduction',
    value: '18',
    unit: '%',
    trend: 'down',
    trendValue: '↓ 3.2% vs last month',
    icon: 'Clock',
    color: '#22c55e',
  },
  {
    id: 'congestion-avoided',
    label: 'Congestion Events Avoided',
    value: '24',
    unit: 'today',
    trend: 'up',
    trendValue: '↑ 12% vs avg',
    icon: 'AlertTriangle',
    color: '#f59e0b',
  },
  {
    id: 'signal-priorities',
    label: 'Signal Priorities Granted',
    value: '37',
    unit: 'today',
    trend: 'up',
    trendValue: '↑ 8% vs avg',
    icon: 'TrafficCone',
    color: '#3b82f6',
  },
  {
    id: 'emergency-routes',
    label: 'Emergency Routes Served',
    value: '128',
    unit: 'this month',
    trend: 'up',
    trendValue: '↑ 15% vs last month',
    icon: 'Route',
    color: '#ef4444',
  },
];

export const mockTravelTimeData: ChartDataPoint[] = [
  { label: 'Mon', value: 14.2, secondary: 18.5 },
  { label: 'Tue', value: 13.8, secondary: 17.2 },
  { label: 'Wed', value: 12.5, secondary: 16.8 },
  { label: 'Thu', value: 11.9, secondary: 17.1 },
  { label: 'Fri', value: 15.1, secondary: 19.3 },
  { label: 'Sat', value: 10.2, secondary: 12.8 },
  { label: 'Sun', value: 9.8, secondary: 11.5 },
];

export const mockCongestionData: ChartDataPoint[] = [
  { label: 'Mon', value: 18 },
  { label: 'Tue', value: 22 },
  { label: 'Wed', value: 31 },
  { label: 'Thu', value: 24 },
  { label: 'Fri', value: 28 },
  { label: 'Sat', value: 12 },
  { label: 'Sun', value: 9 },
];

export const mockRouteOptimizationData: ChartDataPoint[] = [
  { label: 'Jan', value: 68, secondary: 32 },
  { label: 'Feb', value: 72, secondary: 28 },
  { label: 'Mar', value: 75, secondary: 25 },
  { label: 'Apr', value: 71, secondary: 29 },
  { label: 'May', value: 78, secondary: 22 },
  { label: 'Jun', value: 82, secondary: 18 },
  { label: 'Jul', value: 85, secondary: 15 },
  { label: 'Aug', value: 88, secondary: 12 },
];

export const mockSignalCoordinationData: ChartDataPoint[] = [
  { label: '8 AM', value: 4 },
  { label: '9 AM', value: 8 },
  { label: '10 AM', value: 5 },
  { label: '11 AM', value: 3 },
  { label: '12 PM', value: 6 },
  { label: '1 PM', value: 4 },
  { label: '2 PM', value: 7 },
  { label: '3 PM', value: 9 },
  { label: '4 PM', value: 12 },
  { label: '5 PM', value: 15 },
  { label: '6 PM', value: 11 },
  { label: '7 PM', value: 6 },
];

export const mockEmergencyTripsData: ChartDataPoint[] = [
  { label: 'Jan', value: 98 },
  { label: 'Feb', value: 105 },
  { label: 'Mar', value: 112 },
  { label: 'Apr', value: 108 },
  { label: 'May', value: 118 },
  { label: 'Jun', value: 122 },
  { label: 'Jul', value: 125 },
  { label: 'Aug', value: 128 },
];
