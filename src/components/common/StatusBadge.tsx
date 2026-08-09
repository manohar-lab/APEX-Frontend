// ============================================================
// StatusBadge — Reusable traffic/signal status indicator
// ============================================================
import React from 'react';
import { trafficStatusBg, trafficStatusLabel } from '../../utils/formatters';
import type { TrafficStatus } from '../../types';

interface StatusBadgeProps {
  status: TrafficStatus;
  size?: 'sm' | 'md';
  showDot?: boolean;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'sm', showDot = true }) => {
  const sizeClass = size === 'sm' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border font-semibold uppercase tracking-wide ${sizeClass} ${trafficStatusBg(status)}`}>
      {showDot && (
        <span
          className="w-1.5 h-1.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: 'currentColor' }}
        />
      )}
      {trafficStatusLabel(status)}
    </span>
  );
};

export default StatusBadge;
