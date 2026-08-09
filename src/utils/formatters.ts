// ============================================================
// APEX — Utility Functions
// ============================================================

import type { TrafficStatus } from '../types';

// Traffic status helpers
export const trafficStatusColor = (status: TrafficStatus): string => {
  const colors: Record<TrafficStatus, string> = {
    clear: '#22c55e',
    slow: '#f59e0b',
    moderate: '#f97316',
    heavy: '#ef4444',
    critical: '#7c3aed',
  };
  return colors[status] ?? '#64748b';
};

export const trafficStatusLabel = (status: TrafficStatus): string => {
  const labels: Record<TrafficStatus, string> = {
    clear: 'Clear',
    slow: 'Slow',
    moderate: 'Moderate',
    heavy: 'Heavy',
    critical: 'Critical',
  };
  return labels[status] ?? 'Unknown';
};

export const trafficStatusBg = (status: TrafficStatus): string => {
  const bgs: Record<TrafficStatus, string> = {
    clear: 'bg-traffic-clear/10 text-traffic-clear border-traffic-clear/30',
    slow: 'bg-traffic-slow/10 text-traffic-slow border-traffic-slow/30',
    moderate: 'bg-traffic-moderate/10 text-traffic-moderate border-traffic-moderate/30',
    heavy: 'bg-traffic-heavy/10 text-traffic-heavy border-traffic-heavy/30',
    critical: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
  };
  return bgs[status] ?? 'bg-slate-700 text-slate-400 border-slate-600';
};

// Format distance
export const formatDistance = (km: number): string => {
  if (km < 1) return `${Math.round(km * 1000)}m`;
  return `${km.toFixed(1)} km`;
};

// Format time
export const formatETA = (minutes: number): string => {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
};

// Format timestamp
export const formatTimestamp = (date: Date): string => {
  const now = new Date();
  const diff = Math.round((now.getTime() - date.getTime()) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
};

// Format metres
export const formatMetres = (metres: number): string => {
  if (metres >= 1000) return `${(metres / 1000).toFixed(1)} km`;
  return `${metres} m`;
};

// Signal status helpers
export const signalStatusColor = (status: string): string => {
  const map: Record<string, string> = {
    ready: '#22c55e',
    cleared: '#22c55e',
    green: '#22c55e',
    preparing: '#f59e0b',
    yellow: '#f59e0b',
    blocked: '#ef4444',
    red: '#ef4444',
  };
  return map[status] ?? '#64748b';
};

// Live clock
export const getCurrentTime = (): string => {
  return new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
};

// Get current date
export const getCurrentDate = (): string => {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};
