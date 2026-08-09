// ============================================================
// SimulationTimeline — DEMO MODE step tracker
// ============================================================
import React from 'react';
import { CheckCircle2, Circle, Loader, AlertTriangle, Navigation2 } from 'lucide-react';
import type { SimulationStep } from '../../types';

interface SimulationTimelineProps {
  steps: SimulationStep[];
}

const stepIcon = (step: SimulationStep) => {
  if (step.status === 'completed') return <CheckCircle2 size={15} className="text-traffic-clear" />;
  if (step.status === 'active') return <Loader size={15} className="text-apex-blue-bright animate-spin" />;
  if (step.type === 'warning') return <AlertTriangle size={15} className="text-slate-600" />;
  if (step.type === 'route') return <Navigation2 size={15} className="text-slate-600" />;
  return <Circle size={15} className="text-slate-700" />;
};

const stepTextColor = (step: SimulationStep): string => {
  if (step.status === 'completed') return 'text-white';
  if (step.status === 'active') return 'text-apex-blue-bright';
  return 'text-slate-600';
};

const SimulationTimeline: React.FC<SimulationTimelineProps> = ({ steps }) => {
  return (
    <div className="space-y-0">
      {steps.map((step, idx) => (
        <div key={step.id} className="flex gap-3">
          {/* Left: Icon + line */}
          <div className="flex flex-col items-center">
            <div className={`z-10 flex-shrink-0 mt-0.5 ${step.status === 'active' ? 'sim-step-active rounded-full' : ''}`}>
              {stepIcon(step)}
            </div>
            {idx < steps.length - 1 && (
              <div className={`w-px flex-1 mt-1 mb-1 ${step.status === 'completed' ? 'bg-traffic-clear/30' : 'bg-surface-border'}`}
                style={{ minHeight: '16px' }}
              />
            )}
          </div>

          {/* Right: Content */}
          <div className={`pb-3 flex-1 min-w-0 ${idx < steps.length - 1 ? '' : ''}`}>
            <p className={`text-xs font-semibold leading-tight ${stepTextColor(step)}`}>
              {step.label}
            </p>
            {step.detail && step.status !== 'pending' && (
              <p className="text-[10px] text-slate-500 mt-0.5 leading-snug">{step.detail}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SimulationTimeline;
