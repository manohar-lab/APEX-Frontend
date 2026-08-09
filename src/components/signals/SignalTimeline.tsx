// ============================================================
// SignalTimeline — Step-by-step signal coordination timeline
// ============================================================
import React from 'react';
import { CheckCircle2, Circle, Loader } from 'lucide-react';
import type { SignalTimelineStep } from '../../types';

interface SignalTimelineProps {
  steps: SignalTimelineStep[];
}

const SignalTimeline: React.FC<SignalTimelineProps> = ({ steps }) => {
  return (
    <div className="space-y-0">
      {steps.map((step, idx) => (
        <div key={step.id} className="flex gap-3">
          {/* Icon + connector */}
          <div className="flex flex-col items-center">
            <div className="flex-shrink-0 z-10">
              {step.completed ? (
                <CheckCircle2 size={16} className="text-traffic-clear" />
              ) : step.active ? (
                <div className="relative">
                  <Loader size={16} className="text-amber-400 animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full border border-amber-400/30 animate-ping" />
                  </div>
                </div>
              ) : (
                <Circle size={16} className="text-slate-700" />
              )}
            </div>
            {idx < steps.length - 1 && (
              <div
                className="w-px flex-1 mt-1 mb-1"
                style={{
                  backgroundColor: step.completed
                    ? 'rgba(34, 197, 94, 0.3)'
                    : 'rgba(30, 58, 110, 0.8)',
                  minHeight: '20px',
                }}
              />
            )}
          </div>

          {/* Content */}
          <div className="pb-4 flex-1 min-w-0">
            <p className={`text-xs font-semibold leading-tight ${
              step.completed ? 'text-white' :
              step.active ? 'text-amber-300' :
              'text-slate-600'
            }`}>
              {step.completed ? '✓ ' : step.active ? '▶ ' : '○ '}
              {step.label}
            </p>
            {step.active && (
              <p className="text-[10px] text-amber-400/70 mt-0.5 animate-pulse">Processing...</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SignalTimeline;
