// ============================================================
// SignalCoordination — Traffic signal management page
// ============================================================
import React, { useState } from 'react';
import { Radio, Navigation2, AlertCircle } from 'lucide-react';
import { mockSignals } from '../data/mockSignals';
import SignalCard from '../components/signals/SignalCard';
import SignalTimeline from '../components/signals/SignalTimeline';
import type { TrafficSignal } from '../types';
import { formatMetres } from '../utils/formatters';

const W = 500, H = 400;

// Ambulance SVG position on signal map
const ambulanceSvgPos = { x: 60, y: 350 };
// Hospital SVG position on signal map
const hospitalSvgPos = { x: 440, y: 70 };

const SignalCoordination: React.FC = () => {
  const [signals, setSignals] = useState<TrafficSignal[]>(mockSignals);
  const [priorityRequested, setPriorityRequested] = useState<Record<string, boolean>>({});
  const [requestingId, setRequestingId] = useState<string | null>(null);

  const handleRequestPriority = async (signalId: string) => {
    setRequestingId(signalId);
    // Simulate network delay
    await new Promise(r => setTimeout(r, 800));

    setPriorityRequested(prev => ({ ...prev, [signalId]: true }));
    setSignals(prev =>
      prev.map(s =>
        s.id === signalId
          ? {
              ...s,
              emergencyStatus: 'preparing',
              timelineSteps: s.timelineSteps.map((step, i) => ({
                ...step,
                completed: i < 2,
                active: i === 2,
              })),
            }
          : s
      )
    );
    setRequestingId(null);

    // After 2s, advance to next step
    setTimeout(() => {
      setSignals(prev =>
        prev.map(s =>
          s.id === signalId
            ? {
                ...s,
                emergencyStatus: 'ready',
                currentSignal: 'green',
                timelineSteps: s.timelineSteps.map((step, i) => ({
                  ...step,
                  completed: i < 4,
                  active: i === 4,
                })),
              }
            : s
        )
      );
    }, 2000);
  };

  const nextSignal = signals[0];

  return (
    <div className="flex h-full overflow-hidden page-enter">
      {/* ── Left: Signal list ── */}
      <div className="w-[300px] flex-shrink-0 border-r border-surface-border flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-surface-border flex-shrink-0">
          <div className="flex items-center gap-2">
            <Radio size={14} className="text-apex-blue-bright" />
            <span className="text-xs font-bold text-white uppercase tracking-wide">Signal Coordination</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-0.5">
            {signals.filter(s => priorityRequested[s.id] || s.emergencyStatus === 'ready').length} of {signals.length} signals coordinated
          </p>

          {/* Progress bar */}
          <div className="mt-2 h-1 bg-navy-900 rounded-full overflow-hidden">
            <div
              className="h-full bg-apex-blue rounded-full transition-all duration-500"
              style={{ width: `${(signals.filter(s => priorityRequested[s.id] || s.emergencyStatus === 'ready').length / signals.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {signals.map((signal, idx) => (
            <div key={signal.id}>
              {idx === 0 && (
                <p className="section-label mb-2 px-1">Immediate</p>
              )}
              {idx === 1 && (
                <p className="section-label mb-2 px-1 mt-1">Upcoming</p>
              )}
              <SignalCard
                signal={signal}
                isNext={idx === 0}
                onRequestPriority={
                  !priorityRequested[signal.id] && signal.emergencyStatus !== 'ready'
                    ? handleRequestPriority
                    : undefined
                }
                priorityRequested={priorityRequested[signal.id] ?? false}
              />
              {requestingId === signal.id && (
                <div className="text-center py-2">
                  <span className="text-[10px] text-apex-blue-bright animate-pulse">
                    Contacting signal controller...
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── Center: Corridor map + next signal detail ── */}
      <div className="flex-1 flex flex-col min-w-0 p-4 overflow-hidden gap-4">
        {/* Emergency corridor visualization */}
        <div className="apex-card flex-shrink-0">
          <div className="px-4 py-3 border-b border-surface-border flex items-center gap-2">
            <Navigation2 size={13} className="text-apex-blue-bright" />
            <span className="text-xs font-bold text-white uppercase tracking-wide">Emergency Corridor</span>
            <span className="demo-badge ml-auto">Simulated Route</span>
          </div>
          <div className="p-4">
            <div className="map-container rounded-lg overflow-hidden" style={{ height: '220px' }}>
              <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
                {/* Background road */}
                <path
                  d="M 60 350 L 130 320 L 200 295 L 270 270 L 340 220 L 400 160 L 440 100"
                  stroke="rgba(30,58,110,0.5)"
                  strokeWidth={14}
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Emergency corridor highlight */}
                <path
                  d="M 60 350 L 130 320 L 200 295 L 270 270 L 340 220 L 400 160 L 440 100"
                  stroke="#2563eb"
                  strokeWidth={4}
                  fill="none"
                  strokeLinecap="round"
                  opacity={0.8}
                />
                <path
                  d="M 60 350 L 130 320 L 200 295 L 270 270 L 340 220 L 400 160 L 440 100"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth={1.5}
                  fill="none"
                  strokeDasharray="12 18"
                />
                {/* Corridor glow */}
                <path
                  d="M 60 350 L 130 320 L 200 295 L 270 270 L 340 220 L 400 160 L 440 100"
                  stroke="#2563eb"
                  strokeWidth={18}
                  fill="none"
                  strokeLinecap="round"
                  opacity={0.04}
                />

                {/* Signal markers on corridor */}
                {[
                  { x: 130, y: 320, s: signals[0], dist: '420 m' },
                  { x: 200, y: 295, s: signals[1], dist: '850 m' },
                  { x: 310, y: 240, s: signals[2], dist: '1.4 km' },
                  { x: 400, y: 160, s: signals[3], dist: '2.1 km' },
                ].map(({ x, y, s, dist }, idx) => {
                  const color =
                    priorityRequested[s.id] || s.emergencyStatus === 'ready' ? '#22c55e' :
                    s.emergencyStatus === 'preparing' ? '#f59e0b' : '#ef4444';
                  return (
                    <g key={s.id}>
                      {/* Signal pole */}
                      <line x1={x} y1={y} x2={x} y2={y - 20} stroke="rgba(100,116,139,0.5)" strokeWidth={1.5} />
                      {/* Signal head */}
                      <rect x={x - 7} y={y - 34} width={14} height={14} rx={2} fill="#0f1f3d" stroke="rgba(30,58,110,0.8)" strokeWidth={1} />
                      <circle cx={x} cy={y - 27} r={4} fill={color} opacity={0.9} />
                      {color === '#f59e0b' && (
                        <circle cx={x} cy={y - 27} r={8} fill={color} opacity={0.15} className="animate-ping-slow" />
                      )}
                      {/* Distance label */}
                      <text x={x + 12} y={y - 24} fill="rgba(100,116,139,0.7)" fontSize="7" fontFamily="Inter, sans-serif">
                        Signal {idx + 1}
                      </text>
                      <text x={x + 12} y={y - 14} fill={color} fontSize="7" fontFamily="Inter, sans-serif" fontWeight="600">
                        {dist}
                      </text>
                    </g>
                  );
                })}

                {/* Ambulance */}
                <g transform={`translate(${ambulanceSvgPos.x}, ${ambulanceSvgPos.y})`} className="ambulance-marker">
                  <circle cx={0} cy={0} r={18} fill="rgba(239,68,68,0.08)" className="animate-ping-slow" />
                  <rect x={-12} y={-9} width={24} height={14} rx={3} fill="#ef4444" />
                  <rect x={-1.5} y={-6} width={3} height={8} rx={0.8} fill="white" opacity={0.95} />
                  <rect x={-6} y={-1.5} width={12} height={3} rx={0.8} fill="white" opacity={0.95} />
                  <text x={0} y={13} textAnchor="middle" fill="#f87171" fontSize="6" fontFamily="Inter, sans-serif" fontWeight="800">AMB-102</text>
                </g>

                {/* Hospital */}
                <g transform={`translate(${hospitalSvgPos.x}, ${hospitalSvgPos.y})`}>
                  <circle cx={0} cy={0} r={16} fill="rgba(37,99,235,0.1)" className="animate-ping-slow" />
                  <rect x={-13} y={-13} width={26} height={26} rx={4} fill="#1d4ed8" stroke="#3b82f6" strokeWidth={1.5} />
                  <rect x={-1.5} y={-8} width={3} height={16} rx={1} fill="white" opacity={0.9} />
                  <rect x={-8} y={-1.5} width={16} height={3} rx={1} fill="white" opacity={0.9} />
                  <text x={0} y={22} textAnchor="middle" fill="#93c5fd" fontSize="7" fontFamily="Inter, sans-serif" fontWeight="700">Apollo</text>
                </g>
              </svg>
            </div>
          </div>
        </div>

        {/* Next signal detailed info */}
        <div className="flex-1 apex-card overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-surface-border flex-shrink-0">
            <div className="flex items-center gap-2">
              <AlertCircle size={13} className="text-amber-400" />
              <span className="text-xs font-bold text-white uppercase tracking-wide">Next Signal — Timeline</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {nextSignal.name} — {formatMetres(nextSignal.distance)} ahead
            </p>
          </div>
          <div className="p-4 flex-1 overflow-y-auto">
            <SignalTimeline steps={nextSignal.timelineSteps} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignalCoordination;
