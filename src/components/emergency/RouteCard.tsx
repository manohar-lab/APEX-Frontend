// ============================================================
// RouteCard — Route option display
// ============================================================
import React from 'react';
import {
  Navigation2, Clock, AlertTriangle, Zap, Brain, Star, ChevronRight
} from 'lucide-react';
import type { Route } from '../../types';
import { trafficStatusColor, trafficStatusLabel } from '../../utils/formatters';

interface RouteCardProps {
  route: Route;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onNavigate?: (id: string) => void;
}

const trafficIcon = (status: Route['trafficStatus']) => {
  if (status === 'clear') return '🟢';
  if (status === 'slow' || status === 'moderate') return '🟡';
  return '🔴';
};

const RouteCard: React.FC<RouteCardProps> = ({
  route, isSelected, onSelect, onNavigate
}) => {
  const borderColor = route.isRecommended
    ? 'border-apex-blue/50'
    : isSelected
    ? 'border-slate-500/50'
    : 'border-surface-border';

  return (
    <div
      className={`apex-card border ${borderColor} cursor-pointer hover:border-apex-blue/30 transition-all duration-200 overflow-hidden ${route.isRecommended ? 'bg-apex-blue/5' : ''}`}
      onClick={() => onSelect(route.id)}
    >
      {/* Recommended strip */}
      {route.isRecommended && (
        <div className="bg-apex-blue/15 border-b border-apex-blue/20 px-3 py-1.5 flex items-center gap-1.5">
          <Star size={10} className="text-apex-blue-bright" fill="currentColor" />
          <span className="text-[10px] font-bold text-apex-blue-bright uppercase tracking-wider">
            APEX Recommended
          </span>
        </div>
      )}

      <div className="p-3">
        {/* Header row */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: route.color }}
            />
            <span className="text-sm font-bold text-white">{route.label}</span>
          </div>
          <span className={`text-[10px] font-semibold flex items-center gap-1`}
            style={{ color: trafficStatusColor(route.trafficStatus) }}>
            {trafficIcon(route.trafficStatus)} {trafficStatusLabel(route.trafficStatus)}
          </span>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="bg-navy-900 rounded-md p-2 border border-surface-border/50">
            <div className="flex items-center gap-1 mb-0.5">
              <Navigation2 size={9} className="text-slate-500" />
              <span className="text-[9px] text-slate-500 uppercase tracking-wide">Distance</span>
            </div>
            <span className="text-base font-bold text-white">{route.distance} <span className="text-xs font-normal text-slate-400">km</span></span>
          </div>
          <div className="bg-navy-900 rounded-md p-2 border border-surface-border/50">
            <div className="flex items-center gap-1 mb-0.5">
              <Clock size={9} className="text-slate-500" />
              <span className="text-[9px] text-slate-500 uppercase tracking-wide">ETA</span>
            </div>
            <span className="text-base font-bold text-white">{route.eta} <span className="text-xs font-normal text-slate-400">min</span></span>
          </div>
        </div>

        {/* Tags */}
        <div className="space-y-1 mb-3">
          <div className="flex items-center gap-1.5">
            <Brain size={10} className="text-slate-500" />
            <span className="text-[10px] text-slate-400">
              Predicted delay: <span className={route.predictedDelay > 4 ? 'text-emergency-red' : route.predictedDelay > 2 ? 'text-traffic-slow' : 'text-traffic-clear'}>+{route.predictedDelay} min</span>
            </span>
          </div>
          {route.signalsCoordinated > 0 && (
            <div className="flex items-center gap-1.5">
              <Zap size={10} className="text-apex-blue-bright" />
              <span className="text-[10px] text-slate-400">
                {route.signalsCoordinated} signal{route.signalsCoordinated > 1 ? 's' : ''} coordinated
              </span>
            </div>
          )}
          {route.trafficStatus === 'heavy' && (
            <div className="flex items-center gap-1.5">
              <AlertTriangle size={10} className="text-emergency-red" />
              <span className="text-[10px] text-emergency-red">Heavy congestion ahead</span>
            </div>
          )}
        </div>

        {/* Action button */}
        {route.isRecommended ? (
          <button
            id={`navigate-${route.id}`}
            className="apex-btn-primary w-full justify-center text-xs"
            onClick={e => { e.stopPropagation(); onNavigate?.(route.id); }}
          >
            <Navigation2 size={13} />
            NAVIGATE
          </button>
        ) : (
          <button
            id={`view-${route.id}`}
            className="apex-btn-ghost w-full justify-center text-xs"
            onClick={e => { e.stopPropagation(); onSelect(route.id); }}
          >
            VIEW
            <ChevronRight size={13} />
          </button>
        )}
      </div>
    </div>
  );
};

export default RouteCard;
