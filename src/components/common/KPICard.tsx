// ============================================================
// KPICard — Analytics KPI metric card
// ============================================================
import React from 'react';
import {
  Clock, AlertTriangle, Route, TrendingUp, TrendingDown, Minus,
  Activity, Shield, Zap, Navigation
} from 'lucide-react';
import type { KPIMetric } from '../../types';

const iconMap: Record<string, React.ReactNode> = {
  Clock: <Clock size={20} />,
  AlertTriangle: <AlertTriangle size={20} />,
  Route: <Route size={20} />,
  TrafficCone: <Shield size={20} />,
  Activity: <Activity size={20} />,
  Zap: <Zap size={20} />,
  Navigation: <Navigation size={20} />,
};

interface KPICardProps {
  metric: KPIMetric;
}

const KPICard: React.FC<KPICardProps> = ({ metric }) => {
  const TrendIcon =
    metric.trend === 'up' ? TrendingUp :
    metric.trend === 'down' ? TrendingDown : Minus;

  const trendColor =
    metric.trend === 'up' ? 'text-emerald-400' :
    metric.trend === 'down' ? 'text-red-400' : 'text-slate-400';

  return (
    <div className="apex-card p-5 flex flex-col gap-3 hover:border-apex-blue/40 transition-colors duration-200">
      {/* Header row */}
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${metric.color}18`, color: metric.color }}
        >
          {iconMap[metric.icon] ?? <Activity size={20} />}
        </div>
        <span className={`flex items-center gap-1 text-xs font-medium ${trendColor}`}>
          <TrendIcon size={12} />
          {metric.trendValue}
        </span>
      </div>

      {/* Value */}
      <div className="flex items-end gap-1.5">
        <span className="text-3xl font-bold text-white tabular-nums">{metric.value}</span>
        {metric.unit && (
          <span className="text-sm text-slate-400 mb-1">{metric.unit}</span>
        )}
      </div>

      {/* Label */}
      <p className="text-xs text-slate-400 font-medium leading-tight">{metric.label}</p>
    </div>
  );
};

export default KPICard;
