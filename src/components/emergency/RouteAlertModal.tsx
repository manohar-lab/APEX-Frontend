// ============================================================
// RouteAlertModal — Congestion re-route alert dialog
// ============================================================
import React from 'react';
import { AlertTriangle, Navigation2, Clock, ArrowRight, X } from 'lucide-react';
import type { RouteAlert } from '../../types';

interface RouteAlertModalProps {
  alert: RouteAlert | null;
  isOpen: boolean;
  onSwitchRoute: () => void;
  onKeepCurrent: () => void;
}

const RouteAlertModal: React.FC<RouteAlertModalProps> = ({
  alert, isOpen, onSwitchRoute, onKeepCurrent
}) => {
  if (!isOpen || !alert) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center modal-backdrop">
      <div className="w-full max-w-md mx-4 animate-slide-in-bottom">
        <div className="apex-card-elevated border border-emergency-red/20 overflow-hidden">
          {/* Header */}
          <div className="bg-emergency-red/10 border-b border-emergency-red/20 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emergency-red/15 border border-emergency-red/30 flex items-center justify-center flex-shrink-0">
                <AlertTriangle size={20} className="text-emergency-red" />
              </div>
              <div>
                <h2 className="text-base font-bold text-white">Route Optimization Alert</h2>
                <p className="text-xs text-slate-400 mt-0.5">New congestion detected on current route</p>
              </div>
            </div>
          </div>

          {/* Body */}
          <div className="p-5 space-y-4">
            {/* Congestion info */}
            <div className="bg-emergency-red/5 border border-emergency-red/15 rounded-lg p-3">
              <p className="text-[10px] text-slate-500 uppercase tracking-wide mb-1">Congestion Detected</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">{alert.junction}</span>
                <span className="text-xs font-bold text-emergency-red">+{alert.predictedDelay} min delay</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">
                Incident on <span className="text-white">{alert.currentRoute}</span> causing significant delay
              </p>
            </div>

            {/* ETA comparison */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-navy-900 rounded-lg p-3 border border-surface-border text-center">
                <p className="text-[10px] text-slate-500 uppercase mb-1">Current ETA</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-2xl font-black text-emergency-red tabular-nums">{alert.currentEta}</span>
                  <span className="text-sm text-slate-400 mb-0.5">min</span>
                </div>
                <p className="text-[10px] text-slate-500 mt-1">{alert.currentRoute}</p>
              </div>
              <div className="bg-navy-900 rounded-lg p-3 border border-apex-blue/30 text-center">
                <p className="text-[10px] text-apex-blue-bright uppercase mb-1">Alternate ETA</p>
                <div className="flex items-end justify-center gap-1">
                  <span className="text-2xl font-black text-white tabular-nums">{alert.alternativeEta}</span>
                  <span className="text-sm text-slate-400 mb-0.5">min</span>
                </div>
                <p className="text-[10px] text-apex-blue-bright mt-1">{alert.recommendedRoute}</p>
              </div>
            </div>

            {/* Time saved */}
            <div className="flex items-center justify-center gap-2 py-2 bg-traffic-clear/5 rounded-lg border border-traffic-clear/20">
              <Clock size={14} className="text-traffic-clear" />
              <span className="text-sm font-bold text-traffic-clear">
                Save {alert.timeSaved} minutes by switching route
              </span>
            </div>

            {/* Route change arrow */}
            <div className="flex items-center justify-center gap-3 text-sm">
              <span className="text-slate-400 font-medium">{alert.currentRoute}</span>
              <ArrowRight size={16} className="text-apex-blue-bright" />
              <span className="text-white font-bold">{alert.recommendedRoute}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="px-5 pb-5 grid grid-cols-2 gap-3">
            <button
              id="keep-current-route"
              onClick={onKeepCurrent}
              className="apex-btn-ghost justify-center py-3"
            >
              <X size={15} />
              KEEP CURRENT
            </button>
            <button
              id="switch-route"
              onClick={onSwitchRoute}
              className="apex-btn-primary justify-center py-3 font-bold"
            >
              <Navigation2 size={15} />
              SWITCH ROUTE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteAlertModal;
