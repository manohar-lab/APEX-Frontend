// ─────────────────────────────────────────────────────────────
// SignalCoordination — Clean corridor map + compact signal list
// ─────────────────────────────────────────────────────────────
import React, { useState } from 'react';
import { Radio, CheckCircle2, Clock, Loader, X } from 'lucide-react';
import { mockSignals } from '../data/mockSignals';
import type { TrafficSignal } from '../types';
import { formatMetres } from '../utils/formatters';

const W = 900, H = 540;

// Ambulance + hospital positions on this map
const AMB = { x: 60, y: 430 };
const HOSP = { x: 840, y: 100 };

// Corridor path
const CORRIDOR = 'M 60 430 L 140 390 L 230 360 L 320 330 L 420 295 L 520 255 L 620 205 L 720 158 L 840 100';

// Signal positions along corridor
const sigPositions = [
  { x: 150, y: 385 },
  { x: 270, y: 350 },
  { x: 460, y: 280 },
  { x: 680, y: 175 },
];

const SignalCoordination: React.FC = () => {
  const [signals, setSignals] = useState<TrafficSignal[]>(mockSignals);
  const [priorityReq, setPriorityReq] = useState<Record<string, boolean>>({});
  const [requesting, setRequesting] = useState<string | null>(null);
  const [selectedSignal, setSelectedSignal] = useState<TrafficSignal | null>(mockSignals[0]);
  const [panelOpen, setPanelOpen] = useState(true);

  const coordinated = signals.filter(s => priorityReq[s.id] || s.emergencyStatus === 'ready').length;

  const handleRequest = async (id: string) => {
    setRequesting(id);
    await new Promise(r => setTimeout(r, 800));
    setPriorityReq(prev => ({ ...prev, [id]: true }));
    setSignals(prev => prev.map(s =>
      s.id === id ? { ...s, emergencyStatus: 'preparing', currentSignal: 'yellow' as const } : s
    ));
    setRequesting(null);
    setTimeout(() => {
      setSignals(prev => prev.map(s =>
        s.id === id ? { ...s, emergencyStatus: 'ready', currentSignal: 'green' as const } : s
      ));
    }, 2000);
  };

  const sigColor = (signal: TrafficSignal, req: boolean) => {
    if (req || signal.emergencyStatus === 'ready') return '#34a853';
    if (signal.emergencyStatus === 'preparing') return '#fbbc04';
    return '#ea4335';
  };

  return (
    <div className="relative flex-1 overflow-hidden page-enter">
      {/* ── Map: emergency corridor ── */}
      <div className="map-container absolute inset-0" style={{ background: '#242f3e' }}>
        <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
          <rect width={W} height={H} fill="#242f3e" />

          {/* Background streets */}
          {[
            'M 0 440 L 900 300',
            'M 0 350 L 900 210',
            'M 150 0 L 150 540',
            'M 400 0 L 400 540',
            'M 650 0 L 650 540',
          ].map((d, i) => (
            <g key={i}>
              <path d={d} stroke="#212a37" strokeWidth={5} fill="none" strokeLinecap="round" />
              <path d={d} stroke="#38414e" strokeWidth={3} fill="none" strokeLinecap="round" />
            </g>
          ))}

          {/* Emergency corridor background glow */}
          <path d={CORRIDOR} stroke="#1a73e8" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.06} />
          {/* Corridor road */}
          <path d={CORRIDOR} stroke="#212a37" strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d={CORRIDOR} stroke="#38414e" strokeWidth={7} fill="none" strokeLinecap="round" />
          {/* Active corridor line */}
          <path d={CORRIDOR} stroke="#1a73e8" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9} />
          {/* Direction dashes */}
          <path d={CORRIDOR} stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} fill="none" strokeDasharray="14 22" />

          {/* Progress bar on corridor (filled based on coordinated) */}
          {coordinated > 0 && (
            <path
              d={`M 60 430 L ${60 + ((840-60) * coordinated / signals.length)} ${430 - ((430-100) * coordinated / signals.length)}`}
              stroke="#34a853"
              strokeWidth={5}
              fill="none"
              strokeLinecap="round"
              opacity={0.6}
            />
          )}

          {/* Signal markers along corridor */}
          {signals.map((s, idx) => {
            const pos = sigPositions[idx];
            if (!pos) return null;
            const c = sigColor(s, priorityReq[s.id]);
            const isSelected = selectedSignal?.id === s.id;
            return (
              <g
                key={s.id}
                className="cursor-pointer"
                onClick={() => { setSelectedSignal(s); setPanelOpen(true); }}
              >
                {/* Selection ring */}
                {isSelected && (
                  <circle cx={pos.x} cy={pos.y} r={20} stroke="white" strokeWidth={1.5} fill="none" strokeDasharray="4 3" />
                )}
                {/* Signal pole */}
                <line x1={pos.x} y1={pos.y} x2={pos.x} y2={pos.y - 24} stroke="rgba(255,255,255,0.25)" strokeWidth={1.5} />
                {/* Signal head */}
                <rect x={pos.x - 8} y={pos.y - 38} width={16} height={14} rx={2} fill="#1e2533" stroke="rgba(255,255,255,0.1)" strokeWidth={0.5} />
                {/* Signal light */}
                <circle cx={pos.x} cy={pos.y - 31} r={4} fill={c} opacity={0.9} />
                {c === '#fbbc04' && (
                  <circle cx={pos.x} cy={pos.y - 31} r={8} fill={c} opacity={0.2} className="animate-ping-slow" />
                )}
                {/* Distance label */}
                <text x={pos.x + 14} y={pos.y - 29} fill="rgba(141,145,153,0.8)" fontSize="7.5" fontFamily="Inter,sans-serif">
                  {formatMetres(s.distance)}
                </text>
              </g>
            );
          })}

          {/* Ambulance */}
          <g transform={`translate(${AMB.x},${AMB.y})`} className="ambulance-marker">
            <circle cx={0} cy={0} r={18} fill="rgba(234,67,53,0.12)" className="animate-ping-slow" />
            <rect x={-13} y={-9} width={26} height={16} rx={4} fill="#ea4335" />
            <rect x={-1.5} y={-6} width={3} height={10} rx={0.8} fill="white" opacity={0.95} />
            <rect x={-7} y={-1.5} width={14} height={3} rx={0.8} fill="white" opacity={0.95} />
            <text x={0} y={15} textAnchor="middle" fill="rgba(234,67,53,0.9)" fontSize="6.5" fontFamily="Inter,sans-serif" fontWeight="700">AMB-102</text>
          </g>

          {/* Hospital */}
          <g transform={`translate(${HOSP.x},${HOSP.y})`}>
            <circle cx={0} cy={0} r={18} fill="rgba(26,115,232,0.12)" className="animate-ping-slow" />
            <rect x={-13} y={-13} width={26} height={26} rx={4} fill="#1d4ed8" stroke="rgba(255,255,255,0.2)" strokeWidth={1} />
            <rect x={-1.5} y={-8} width={3} height={16} rx={0.8} fill="white" opacity={0.9} />
            <rect x={-8} y={-1.5} width={16} height={3} rx={0.8} fill="white" opacity={0.9} />
            <text x={0} y={22} textAnchor="middle" fill="#93c5fd" fontSize="7" fontFamily="Inter,sans-serif" fontWeight="600">Apollo</text>
          </g>
        </svg>
      </div>

      {/* ── Top bar ── */}
      <div className="map-panel absolute top-3 left-3 px-3 py-2 flex items-center gap-3">
        <Radio size={14} className="text-primary" />
        <span className="text-xs font-semibold text-app-text">Signal Coordination</span>
        <span className="text-2xs text-app-muted">·</span>
        <span className={`text-xs font-semibold ${coordinated === signals.length ? 'text-traffic-clear' : 'text-app-muted'}`}>
          {coordinated}/{signals.length} coordinated
        </span>
        {/* Progress bar */}
        <div className="w-24 h-1 bg-app-bg rounded-full overflow-hidden">
          <div
            className="h-full bg-traffic-clear rounded-full transition-all duration-500"
            style={{ width: `${(coordinated / signals.length) * 100}%` }}
          />
        </div>
      </div>

      {/* ── Signal list (left side) ── */}
      <div className="map-panel absolute top-14 left-3 w-52 max-h-[calc(100%-80px)] overflow-y-auto">
        <div className="px-3 py-2.5 border-b border-app-border">
          <p className="text-xs font-semibold text-app-text">Signals ahead</p>
        </div>
        <div className="divide-y divide-app-border">
          {signals.map((s, idx) => {
            const isPriority = priorityReq[s.id] || s.emergencyStatus === 'ready';
            const isActive = selectedSignal?.id === s.id;
            const c = sigColor(s, priorityReq[s.id]);
            return (
              <div
                key={s.id}
                className={`px-3 py-2.5 cursor-pointer transition-colors ${isActive ? 'bg-primary-bg' : 'hover:bg-app-bg'}`}
                onClick={() => { setSelectedSignal(s); setPanelOpen(true); }}
              >
                <div className="flex items-center gap-2">
                  {/* Signal light dot */}
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: c }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-app-text truncate">{s.name.split(' ')[0]}</p>
                    <p className="text-2xs text-app-muted">{formatMetres(s.distance)} · {s.estimatedArrival}s</p>
                  </div>
                  {/* Status icon */}
                  {isPriority ? (
                    <CheckCircle2 size={13} className="text-traffic-clear flex-shrink-0" />
                  ) : requesting === s.id ? (
                    <Loader size={13} className="text-primary animate-spin flex-shrink-0" />
                  ) : (
                    <button
                      onClick={e => { e.stopPropagation(); handleRequest(s.id); }}
                      className="text-2xs text-primary font-semibold hover:underline flex-shrink-0"
                    >
                      Request
                    </button>
                  )}
                </div>
                {idx === 0 && (
                  <span className="text-2xs text-amber-600 font-semibold">▶ NEXT</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Detail panel (right, signal selected) ── */}
      {panelOpen && selectedSignal && (
        <div className="map-panel absolute top-3 right-3 w-64 slide-in-right">
          <div className="px-3 py-2.5 border-b border-app-border flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-app-text">{selectedSignal.name}</p>
              <p className="text-xs text-app-muted">{formatMetres(selectedSignal.distance)} ahead</p>
            </div>
            <button onClick={() => setPanelOpen(false)} className="btn-icon w-6 h-6">
              <X size={13} />
            </button>
          </div>
          <div className="px-3 py-3 space-y-3">
            {/* Current state */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-app-bg rounded-lg p-2">
                <p className="text-2xs text-app-muted">Current Signal</p>
                <p className="text-xs font-semibold mt-0.5 capitalize text-app-text">{selectedSignal.currentSignal}</p>
              </div>
              <div className="bg-app-bg rounded-lg p-2">
                <p className="text-2xs text-app-muted">Arrival</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <Clock size={10} className="text-app-muted" />
                  <p className="text-xs font-semibold text-app-text">{selectedSignal.estimatedArrival}s</p>
                </div>
              </div>
            </div>

            {/* Emergency status */}
            {(() => {
              const granted = priorityReq[selectedSignal.id] || selectedSignal.emergencyStatus === 'ready';
              const preparing = selectedSignal.emergencyStatus === 'preparing';
              return (
                <div className={`rounded-lg px-3 py-2 ${granted ? 'bg-green-50 border border-green-200' : preparing ? 'bg-yellow-50 border border-yellow-200' : 'bg-app-bg border border-app-border'}`}>
                  <div className="flex items-center gap-2">
                    {granted ? (
                      <><CheckCircle2 size={13} className="text-traffic-clear" /><span className="text-xs font-semibold text-traffic-clear">Priority Granted</span></>
                    ) : preparing ? (
                      <><Loader size={13} className="text-traffic-slow animate-spin" /><span className="text-xs font-semibold text-traffic-slow">Preparing corridor...</span></>
                    ) : requesting === selectedSignal.id ? (
                      <><Loader size={13} className="text-primary animate-spin" /><span className="text-xs font-semibold text-primary">Contacting controller...</span></>
                    ) : (
                      <span className="text-xs text-app-muted">No priority requested</span>
                    )}
                  </div>
                </div>
              );
            })()}

            {/* Timeline steps */}
            <div>
              <p className="text-2xs font-semibold text-app-muted uppercase tracking-wide mb-2">Coordination Steps</p>
              <div className="space-y-2">
                {selectedSignal.timelineSteps.map(step => (
                  <div key={step.id} className="flex items-center gap-2">
                    {step.completed ? (
                      <CheckCircle2 size={13} className="text-traffic-clear flex-shrink-0" />
                    ) : step.active ? (
                      <Loader size={13} className="text-primary animate-spin flex-shrink-0" />
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border border-app-border flex-shrink-0" />
                    )}
                    <span className={`text-xs ${step.completed ? 'text-app-text' : step.active ? 'text-primary font-semibold' : 'text-app-muted'}`}>
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Request button */}
            {!priorityReq[selectedSignal.id] && selectedSignal.emergencyStatus !== 'ready' && (
              <button
                onClick={() => handleRequest(selectedSignal.id)}
                disabled={!!requesting}
                className="btn-primary w-full justify-center text-xs"
              >
                <Radio size={12} />
                {requesting === selectedSignal.id ? 'Requesting...' : 'Request Priority'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SignalCoordination;
