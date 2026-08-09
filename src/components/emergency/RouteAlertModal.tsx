// ─────────────────────────────────────────────────────────────
// RouteAlertModal — Clean congestion re-route modal
// ─────────────────────────────────────────────────────────────
import React from 'react';
import { AlertTriangle, Navigation2, Clock, ArrowRight, X } from 'lucide-react';
import type { RouteAlert } from '../../types';

interface RouteAlertModalProps {
  alert: RouteAlert | null;
  isOpen: boolean;
  onSwitchRoute: () => void;
  onKeepCurrent: () => void;
}

const RouteAlertModal: React.FC<RouteAlertModalProps> = ({ alert, isOpen, onSwitchRoute, onKeepCurrent }) => {
  if (!isOpen || !alert) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center modal-backdrop">
      <div className="w-full max-w-sm mx-4 slide-up">
        <div className="bg-white rounded-2xl shadow-popup overflow-hidden">
          {/* Header */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-app-border">
            <div className="w-9 h-9 rounded-xl bg-emergency-bg flex items-center justify-center flex-shrink-0">
              <AlertTriangle size={17} className="text-emergency" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-app-text">Route Optimization Alert</h2>
              <p className="text-xs text-app-muted">Congestion detected on current route</p>
            </div>
            <button onClick={onKeepCurrent} className="btn-icon w-7 h-7 ml-auto">
              <X size={14} />
            </button>
          </div>

          {/* Content */}
          <div className="p-5 space-y-4">
            {/* Congestion */}
            <div className="bg-emergency-bg rounded-lg p-3">
              <p className="text-2xs text-app-muted uppercase tracking-wide mb-1">Congestion Detected</p>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-app-text">{alert.junction}</span>
                <span className="text-xs font-bold text-emergency">+{alert.predictedDelay} min</span>
              </div>
            </div>

            {/* ETA comparison */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-app-bg rounded-xl p-3 text-center">
                <p className="text-2xs text-app-muted uppercase mb-1">Current ETA</p>
                <p className="text-2xl font-black text-emergency tabular-nums">{alert.currentEta}<span className="text-sm font-normal text-app-muted ml-1">min</span></p>
                <p className="text-2xs text-app-muted mt-1">{alert.currentRoute}</p>
              </div>
              <div className="bg-primary-bg rounded-xl p-3 text-center border border-primary/20">
                <p className="text-2xs text-primary uppercase mb-1">Alternate ETA</p>
                <p className="text-2xl font-black text-app-text tabular-nums">{alert.alternativeEta}<span className="text-sm font-normal text-app-muted ml-1">min</span></p>
                <p className="text-2xs text-primary mt-1">{alert.recommendedRoute}</p>
              </div>
            </div>

            {/* Time saved */}
            <div className="flex items-center justify-center gap-2 py-2 bg-green-50 rounded-lg border border-green-200">
              <Clock size={13} className="text-traffic-clear" />
              <span className="text-xs font-semibold text-traffic-clear">Save {alert.timeSaved} minutes by switching</span>
            </div>

            {/* Route change arrow */}
            <div className="flex items-center justify-center gap-2 text-sm">
              <span className="text-app-muted">{alert.currentRoute}</span>
              <ArrowRight size={14} className="text-primary" />
              <span className="font-semibold text-app-text">{alert.recommendedRoute}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="px-5 pb-5 grid grid-cols-2 gap-3">
            <button id="keep-current-route" onClick={onKeepCurrent} className="btn-ghost justify-center py-2.5 border border-app-border rounded-lg">
              Keep Current
            </button>
            <button id="switch-route" onClick={onSwitchRoute} className="btn-primary justify-center py-2.5 font-semibold">
              <Navigation2 size={14} />
              Switch Route
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteAlertModal;
