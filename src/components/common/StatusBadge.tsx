// ─────────────────────────────────────────────────────────────
// StatusBadge — Clean traffic status pill
// ─────────────────────────────────────────────────────────────
import React from 'react';
import type { TrafficStatus } from '../../types';

const config: Record<TrafficStatus, { label: string; cls: string; dot: string }> = {
  clear:    { label: 'Clear',    cls: 'bg-green-50 text-green-700',    dot: 'bg-traffic-clear' },
  slow:     { label: 'Slow',     cls: 'bg-yellow-50 text-yellow-700',  dot: 'bg-traffic-slow' },
  moderate: { label: 'Moderate', cls: 'bg-orange-50 text-orange-700',  dot: 'bg-traffic-moderate' },
  heavy:    { label: 'Heavy',    cls: 'bg-red-50 text-emergency',      dot: 'bg-traffic-heavy' },
  critical: { label: 'Critical', cls: 'bg-purple-50 text-purple-700',  dot: 'bg-purple-500' },
};

interface StatusBadgeProps {
  status: TrafficStatus;
  size?: 'sm' | 'md';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'sm' }) => {
  const { label, cls, dot } = config[status] ?? config.clear;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full font-medium ${size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-2.5 py-1'} ${cls}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
};

export default StatusBadge;
