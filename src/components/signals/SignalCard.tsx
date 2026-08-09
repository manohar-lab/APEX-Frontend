// ============================================================
// SignalCard — Individual traffic signal status card
// ============================================================
import React from 'react';
import { Clock, Navigation2, Radio } from 'lucide-react';
import type { TrafficSignal } from '../../types';
import { formatMetres } from '../../utils/formatters';

interface SignalCardProps {
  signal: TrafficSignal;
  isNext?: boolean;
  onRequestPriority?: (id: string) => void;
  priorityRequested?: boolean;
}

const emergencyStatusConfig: Record<string, { label: string; color: string; bg: string }> = {
  ready: { label: 'Ready', color: 'text-traffic-clear', bg: 'bg-traffic-clear/10 border-traffic-clear/30' },
  cleared: { label: 'Cleared', color: 'text-traffic-clear', bg: 'bg-traffic-clear/10 border-traffic-clear/30' },
  preparing: { label: 'Preparing', color: 'text-traffic-slow', bg: 'bg-traffic-slow/10 border-traffic-slow/30' },
  blocked: { label: 'Not Requested', color: 'text-slate-400', bg: 'bg-slate-700/30 border-slate-600/30' },
  requested: { label: 'Requested', color: 'text-apex-blue-bright', bg: 'bg-apex-blue/10 border-apex-blue/30' },
};

const SignalCard: React.FC<SignalCardProps> = ({
  signal, isNext = false, onRequestPriority, priorityRequested = false,
}) => {
  const cfg = emergencyStatusConfig[priorityRequested ? 'requested' : signal.emergencyStatus]
    ?? emergencyStatusConfig.blocked;

  const signalColor =
    signal.currentSignal === 'green' ? '#22c55e' :
    signal.currentSignal === 'yellow' ? '#f59e0b' :
    '#ef4444';

  return (
    <div className={`apex-card p-4 ${isNext ? 'border-amber-500/30 bg-amber-500/5' : ''}`}>
      {/* Top */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          {isNext && (
            <span className="text-[9px] font-bold text-amber-400 uppercase tracking-wider mb-1 block">
              ▶ Next Signal
            </span>
          )}
          <p className="text-sm font-bold text-white truncate">{signal.name}</p>
        </div>
        {/* Traffic light visual */}
        <div className="ml-3 flex-shrink-0 bg-navy-950 border border-surface-border rounded-md p-1.5 flex flex-col gap-1 items-center">
          {['red', 'yellow', 'green'].map(c => (
            <div
              key={c}
              className="w-3 h-3 rounded-full transition-all duration-300"
              style={{
                backgroundColor: c === signal.currentSignal ? signalColor : '#1e3a6e',
                boxShadow: c === signal.currentSignal ? `0 0 8px ${signalColor}` : 'none',
              }}
            />
          ))}
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="bg-navy-900 rounded-md p-2 border border-surface-border/50">
          <div className="flex items-center gap-1 mb-0.5">
            <Navigation2 size={9} className="text-slate-500" />
            <span className="text-[9px] text-slate-500 uppercase">Distance</span>
          </div>
          <span className="text-sm font-bold text-white">{formatMetres(signal.distance)}</span>
        </div>
        <div className="bg-navy-900 rounded-md p-2 border border-surface-border/50">
          <div className="flex items-center gap-1 mb-0.5">
            <Clock size={9} className="text-slate-500" />
            <span className="text-[9px] text-slate-500 uppercase">Arrival</span>
          </div>
          <span className="text-sm font-bold text-white">{signal.estimatedArrival}s</span>
        </div>
      </div>

      {/* Emergency status */}
      <div className={`rounded-md px-3 py-2 border flex items-center justify-between mb-3 ${cfg.bg}`}>
        <div className="flex items-center gap-1.5">
          <Radio size={11} className={cfg.color} />
          <span className={`text-xs font-semibold ${cfg.color}`}>
            Emergency Priority
          </span>
        </div>
        <span className={`text-[10px] font-bold uppercase ${cfg.color}`}>{cfg.label}</span>
      </div>

      {/* Request button */}
      {onRequestPriority && !priorityRequested && signal.emergencyStatus !== 'ready' && signal.emergencyStatus !== 'cleared' && (
        <button
          id={`request-priority-${signal.id}`}
          onClick={() => onRequestPriority(signal.id)}
          className="apex-btn-primary w-full justify-center text-xs"
        >
          <Radio size={12} />
          REQUEST PRIORITY
        </button>
      )}
      {(priorityRequested || signal.emergencyStatus === 'ready') && (
        <div className="flex items-center gap-2 justify-center py-2 bg-traffic-clear/5 border border-traffic-clear/20 rounded-lg">
          <span className="text-xs font-semibold text-traffic-clear">✓ Priority Granted</span>
        </div>
      )}
    </div>
  );
};

export default SignalCard;
