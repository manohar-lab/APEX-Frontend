// ─────────────────────────────────────────────────────────────
// KPICard — Clean analytics metric card
// ─────────────────────────────────────────────────────────────
import React from 'react';
import { Clock, AlertTriangle, Route, TrendingUp, TrendingDown, Minus, Activity, Shield, Zap, Navigation } from 'lucide-react';
import type { KPIMetric } from '../../types';

const iconMap: Record<string, React.ReactNode> = {
  Clock: <Clock size={18} />,
  AlertTriangle: <AlertTriangle size={18} />,
  Route: <Route size={18} />,
  TrafficCone: <Shield size={18} />,
  Activity: <Activity size={18} />,
  Zap: <Zap size={18} />,
  Navigation: <Navigation size={18} />,
};

const KPICard: React.FC<{ metric: KPIMetric }> = ({ metric }) => {
  const TrendIcon = metric.trend === 'up' ? TrendingUp : metric.trend === 'down' ? TrendingDown : Minus;
  const trendColor = metric.trend === 'up' ? 'text-traffic-clear' : metric.trend === 'down' ? 'text-traffic-heavy' : 'text-app-muted';

  return (
    <div className="bg-white rounded-xl p-4 shadow-float">
      <div className="flex items-start justify-between mb-3">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${metric.color}18`, color: metric.color }}>
          {iconMap[metric.icon] ?? <Activity size={18} />}
        </div>
        <span className={`flex items-center gap-0.5 text-xs font-medium ${trendColor}`}>
          <TrendIcon size={11} />{metric.trendValue}
        </span>
      </div>
      <div className="flex items-end gap-1 mb-1">
        <span className="text-2xl font-bold text-app-text tabular-nums">{metric.value}</span>
        {metric.unit && <span className="text-xs text-app-muted mb-0.5">{metric.unit}</span>}
      </div>
      <p className="text-xs text-app-muted font-medium">{metric.label}</p>
    </div>
  );
};

export default KPICard;
