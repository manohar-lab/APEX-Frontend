// ============================================================
// RouteExplanation — "WHY APEX CHOSE THIS ROUTE" panel
// ============================================================
import React from 'react';
import { Brain, CheckCircle2 } from 'lucide-react';
import type { Route } from '../../types';

interface RouteExplanationProps {
  route: Route;
}

const RouteExplanation: React.FC<RouteExplanationProps> = ({ route }) => {
  if (!route.reasoning.length) return null;

  return (
    <div className="apex-card p-4 border-apex-blue/20">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-7 h-7 bg-apex-blue/15 rounded-lg flex items-center justify-center">
          <Brain size={14} className="text-apex-blue-bright" />
        </div>
        <div>
          <p className="text-xs font-bold text-white uppercase tracking-wide">Why APEX Chose This Route</p>
          <p className="text-[10px] text-slate-500">AI-powered route intelligence</p>
        </div>
      </div>

      <div className="space-y-2">
        {route.reasoning.map((reason, idx) => (
          <div key={idx} className="flex items-start gap-2">
            <CheckCircle2 size={13} className="text-traffic-clear flex-shrink-0 mt-0.5" />
            <span className="text-[11px] text-slate-300 leading-snug">{reason}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RouteExplanation;
