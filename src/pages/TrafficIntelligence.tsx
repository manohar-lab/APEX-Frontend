// ─────────────────────────────────────────────────────────────
// TrafficIntelligence — Clean map-style traffic heatmap
// ─────────────────────────────────────────────────────────────
import React, { useState } from 'react';
import { Brain, X, TrendingUp } from 'lucide-react';
import { mockJunctions } from '../data/mockJunctions';
import PredictionChart from '../components/traffic/PredictionChart';
import type { Junction } from '../types';

const W = 900, H = 540;

// Google Maps night palette (reuse from map)
const C = {
  bg: '#242f3e', road: '#38414e', roadStroke: '#212a37',
  major: '#4a5163', label: '#8d9199', labelFaint: '#5c6370',
  water: '#17263c', park: '#1d3028',
};

const trafficColor = (status: string) => {
  if (status === 'clear')    return '#34a853';
  if (status === 'slow')     return '#fbbc04';
  if (status === 'moderate') return '#fa7b17';
  if (status === 'heavy')    return '#ea4335';
  return '#9c27b0';
};

const roads2 = [
  'M 80 205 L 200 198 L 320 192 L 460 185 L 600 180 L 700 176',
  'M 80 255 L 200 248 L 330 242 L 460 236 L 580 230',
  'M 80 308 L 150 305 L 230 300 L 320 294 L 420 282 L 500 268',
  'M 185 350 L 280 372 L 385 394 L 490 415 L 610 436 L 730 455',
  'M 505 72 L 525 130 L 548 192 L 570 255 L 595 318 L 620 382 L 645 445',
  'M 710 72 L 748 165 L 778 265 L 800 365 L 795 455',
  'M 608 72 L 650 130 L 712 205 L 762 280',
];

const areas2 = [
  { d: 'M 100 120 L 220 120 L 220 175 L 100 175 Z', fill: C.park },
  { d: 'M 290 130 L 360 130 L 360 175 L 290 175 Z', fill: C.water },
];

const TrafficIntelligence: React.FC = () => {
  const [selectedJunction, setSelectedJunction] = useState<Junction>(mockJunctions[0]);
  const [panelOpen, setPanelOpen] = useState(true);

  const col = trafficColor(selectedJunction.currentStatus);

  return (
    <div className="relative flex-1 overflow-hidden page-enter">
      {/* ── Full-screen map ── */}
      <div className="map-container absolute inset-0">
        <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
          <rect width={W} height={H} fill={C.bg} />
          {areas2.map((a, i) => <path key={i} d={a.d} fill={a.fill} />)}
          {roads2.map((d, i) => (
            <g key={i}>
              <path d={d} stroke={C.roadStroke} strokeWidth={i < 3 ? 7 : 4} fill="none" strokeLinecap="round" />
              <path d={d} stroke={C.road} strokeWidth={i < 3 ? 5 : 2.5} fill="none" strokeLinecap="round" />
            </g>
          ))}

          {/* Junction markers */}
          {mockJunctions.map(j => {
            const isActive = j.id === selectedJunction.id;
            const c = trafficColor(j.currentStatus);
            const r = isActive ? 16 : 11;
            return (
              <g
                key={j.id}
                className="cursor-pointer"
                onClick={() => { setSelectedJunction(j); setPanelOpen(true); }}
              >
                {/* Outer ring (active) */}
                {isActive && (
                  <circle cx={j.svgPosition.x} cy={j.svgPosition.y} r={26} fill={c} opacity={0.12} className="animate-ping-slow" />
                )}
                {/* Circle */}
                <circle cx={j.svgPosition.x} cy={j.svgPosition.y} r={r + 4} fill={c} opacity={0.15} />
                <circle
                  cx={j.svgPosition.x} cy={j.svgPosition.y} r={r}
                  fill={c} opacity={0.85}
                  stroke={isActive ? 'white' : 'rgba(255,255,255,0.2)'}
                  strokeWidth={isActive ? 2 : 1}
                />
                {/* Short name */}
                <text
                  x={j.svgPosition.x} y={j.svgPosition.y + r + 12}
                  textAnchor="middle" fill={isActive ? 'white' : C.label}
                  fontSize={isActive ? '8.5' : '7.5'} fontFamily="Inter,sans-serif"
                  fontWeight={isActive ? '600' : '400'}
                >
                  {j.name.split(' ')[0]}
                </text>
              </g>
            );
          })}

          <text x={W / 2} y={H - 8} textAnchor="middle" fill="rgba(141,145,153,0.08)" fontSize="9" fontFamily="Inter,sans-serif" letterSpacing="4">
            APEX TRAFFIC INTELLIGENCE — DEMO ML
          </text>
        </svg>
      </div>

      {/* ── Top-left badge ── */}
      <div className="map-panel absolute top-3 left-3 px-3 py-2 flex items-center gap-2">
        <Brain size={14} className="text-primary" />
        <span className="text-xs font-semibold text-app-text">Traffic Intelligence</span>
        <span className="demo-badge ml-1">Demo ML</span>
      </div>

      {/* ── Legend (top-right) ── */}
      <div className="map-panel absolute top-3 right-3 px-3 py-2">
        <div className="flex items-center gap-3">
          {[
            { label: 'Clear', c: '#34a853' },
            { label: 'Slow', c: '#fbbc04' },
            { label: 'Heavy', c: '#ea4335' },
            { label: 'Critical', c: '#9c27b0' },
          ].map(({ label, c }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c }} />
              <span className="text-xs text-app-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Junction filter pills ── */}
      <div className="absolute bottom-3 left-3 right-3 flex items-end gap-2">
        <div className="flex gap-1.5 overflow-x-auto pb-1 flex-1">
          {mockJunctions.map(j => (
            <button
              key={j.id}
              onClick={() => { setSelectedJunction(j); setPanelOpen(true); }}
              className={`flex-shrink-0 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                j.id === selectedJunction.id
                  ? 'bg-white text-app-text border-transparent shadow-float'
                  : 'bg-black/30 text-gray-300 border-white/10 hover:bg-black/50'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: trafficColor(j.currentStatus) }} />
              {j.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* ── Detail Panel (right side, slides in) ── */}
      {panelOpen && (
        <div className="map-panel absolute top-3 right-3 w-72 mt-10 slide-in-right" style={{ top: '52px' }}>
          <div className="px-4 py-3 border-b border-app-border flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: col }} />
                <h3 className="text-sm font-bold text-app-text">{selectedJunction.name}</h3>
              </div>
              <p className="text-xs text-app-muted mt-0.5 font-mono">
                {selectedJunction.lat.toFixed(4)}°N, {selectedJunction.lng.toFixed(4)}°E
              </p>
            </div>
            <button onClick={() => setPanelOpen(false)} className="btn-icon w-6 h-6 ml-2">
              <X size={13} />
            </button>
          </div>

          <div className="px-4 py-3 space-y-3">
            {/* Stats */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Status', value: selectedJunction.currentStatus, highlight: trafficColor(selectedJunction.currentStatus) },
                { label: 'Expected delay', value: `+${selectedJunction.expectedDelay} min` },
                { label: 'ML confidence', value: `${selectedJunction.predictionConfidence}%` },
                { label: 'Peak window', value: selectedJunction.predictionWindow },
              ].map(({ label, value, highlight }) => (
                <div key={label} className="bg-app-bg rounded-lg p-2">
                  <p className="text-2xs text-app-muted uppercase tracking-wide">{label}</p>
                  <p className="text-xs font-semibold mt-0.5 capitalize" style={{ color: highlight ?? '#0f172a' }}>{value}</p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-app-text flex items-center gap-1">
                  <TrendingUp size={11} className="text-app-muted" />
                  Hourly Congestion
                </p>
                <span className="demo-badge">ML Output</span>
              </div>
              <PredictionChart data={selectedJunction.hourlyPredictions} />
            </div>

            {/* Warning */}
            {selectedJunction.predictionConfidence > 85 && selectedJunction.expectedDelay > 5 && (
              <div className="bg-emergency-bg border border-emergency-bg-border rounded-lg px-3 py-2">
                <p className="text-xs font-semibold text-emergency mb-0.5">Peak Warning</p>
                <p className="text-xs text-app-muted leading-snug">
                  Critical congestion expected during {selectedJunction.predictionWindow}. APEX routing avoids this junction.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrafficIntelligence;
