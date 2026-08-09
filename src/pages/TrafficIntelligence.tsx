// ============================================================
// TrafficIntelligence — ML Traffic Prediction page
// ============================================================
import React, { useState } from 'react';
import { Activity, MapPin, Info } from 'lucide-react';
import { mockJunctions } from '../data/mockJunctions';
import JunctionCard from '../components/traffic/JunctionCard';
import type { Junction } from '../types';
import { trafficStatusColor } from '../utils/formatters';

const W = 900, H = 500;

const TrafficIntelligence: React.FC = () => {
  const [selectedJunction, setSelectedJunction] = useState<Junction>(mockJunctions[0]);

  return (
    <div className="flex h-full overflow-hidden page-enter">
      {/* ── Left: Heatmap ── */}
      <div className="flex-1 flex flex-col min-w-0 p-4 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 flex-shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-apex-blue-bright" />
              <h2 className="text-sm font-bold text-white uppercase tracking-wide">Traffic Intelligence</h2>
              <span className="demo-badge">Demo ML Data</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Click a junction to view ML congestion predictions. Data is simulated.
            </p>
          </div>

          {/* Legend */}
          <div className="flex items-center gap-3">
            {[
              { label: 'Clear', color: '#22c55e' },
              { label: 'Slow', color: '#f59e0b' },
              { label: 'Heavy', color: '#ef4444' },
              { label: 'Critical', color: '#7c3aed' },
            ].map(({ label, color }) => (
              <div key={label} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: color }} />
                <span className="text-[10px] text-slate-400">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Map area */}
        <div className="flex-1 map-container rounded-xl border border-surface-border relative overflow-hidden min-h-0">
          <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
            {/* Background blocks */}
            <rect x="60" y="50" width="220" height="160" rx="4" fill="rgba(15,31,61,0.5)" stroke="rgba(30,58,110,0.2)" strokeWidth="0.5" />
            <rect x="380" y="60" width="280" height="200" rx="4" fill="rgba(15,31,61,0.45)" stroke="rgba(30,58,110,0.2)" strokeWidth="0.5" />
            <rect x="250" y="310" width="320" height="150" rx="4" fill="rgba(15,31,61,0.4)" stroke="rgba(30,58,110,0.2)" strokeWidth="0.5" />
            <rect x="680" y="60" width="190" height="390" rx="4" fill="rgba(15,31,61,0.35)" stroke="rgba(30,58,110,0.2)" strokeWidth="0.5" />

            {/* Roads */}
            {[
              'M 80 200 L 200 195 L 320 190 L 440 185 L 580 180 L 680 178',
              'M 80 260 L 200 252 L 320 246 L 440 240 L 560 235',
              'M 80 310 L 140 308 L 220 305 L 300 298 L 380 285 L 450 272',
              'M 200 350 L 290 375 L 390 395 L 490 415 L 600 435 L 720 450',
              'M 500 60 L 520 130 L 545 190 L 570 260 L 600 330 L 630 400',
              'M 700 60 L 720 150 L 748 250 L 765 350 L 760 440',
              'M 600 60 L 640 120 L 700 200 L 750 280',
            ].map((d, i) => (
              <g key={i}>
                <path d={d} stroke="rgba(30,58,110,0.5)" strokeWidth={5} fill="none" strokeLinecap="round" />
                <path d={d} stroke="rgba(22,41,82,0.8)" strokeWidth={3} fill="none" strokeLinecap="round" />
              </g>
            ))}

            {/* Area labels */}
            {[
              { x: 150, y: 130, t: 'Central Bengaluru' },
              { x: 500, y: 130, t: 'East Bengaluru' },
              { x: 380, y: 450, t: 'South Bengaluru' },
              { x: 750, y: 100, t: 'Whitefield' },
            ].map(({ x, y, t }) => (
              <text key={t} x={x} y={y} textAnchor="middle" fill="rgba(71,85,105,0.5)" fontSize="9" fontFamily="Inter, sans-serif">{t}</text>
            ))}

            {/* Junction heatmap nodes */}
            {mockJunctions.map(junction => {
              const isSelected = junction.id === selectedJunction?.id;
              const color = trafficStatusColor(junction.currentStatus);
              const size = isSelected ? 18 : 13;
              return (
                <g
                  key={junction.id}
                  className="heatmap-node"
                  onClick={() => setSelectedJunction(junction)}
                >
                  {/* Outer glow */}
                  <circle
                    cx={junction.svgPosition.x}
                    cy={junction.svgPosition.y}
                    r={isSelected ? 26 : 20}
                    fill={color}
                    opacity={isSelected ? 0.12 : 0.07}
                    className={isSelected ? 'animate-ping-slow' : ''}
                  />
                  {/* Main circle */}
                  <circle
                    cx={junction.svgPosition.x}
                    cy={junction.svgPosition.y}
                    r={size}
                    fill={color}
                    opacity={0.2}
                    stroke={color}
                    strokeWidth={isSelected ? 2 : 1.5}
                  />
                  {/* Inner dot */}
                  <circle
                    cx={junction.svgPosition.x}
                    cy={junction.svgPosition.y}
                    r={size * 0.4}
                    fill={color}
                    opacity={0.9}
                  />
                  {/* Label */}
                  <text
                    x={junction.svgPosition.x}
                    y={junction.svgPosition.y + size + 10}
                    textAnchor="middle"
                    fill={isSelected ? 'white' : 'rgba(100,116,139,0.8)'}
                    fontSize={isSelected ? "8.5" : "7.5"}
                    fontFamily="Inter, sans-serif"
                    fontWeight={isSelected ? "700" : "400"}
                  >
                    {junction.name.split(' ')[0]}
                  </text>
                  {/* Selected ring */}
                  {isSelected && (
                    <circle
                      cx={junction.svgPosition.x}
                      cy={junction.svgPosition.y}
                      r={size + 5}
                      fill="none"
                      stroke={color}
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                    />
                  )}
                </g>
              );
            })}

            {/* DEMO watermark */}
            <text x={W/2} y={H-8} textAnchor="middle" fill="rgba(37,99,235,0.1)" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="3">
              APEX TRAFFIC INTELLIGENCE — DEMO ML VISUALIZATION
            </text>
          </svg>

          {/* Junction count overlay */}
          <div className="absolute top-3 left-3 flex items-center gap-2 bg-navy-900/90 border border-surface-border rounded-lg px-3 py-1.5">
            <MapPin size={11} className="text-apex-blue-bright" />
            <span className="text-xs text-slate-300">{mockJunctions.length} junctions monitored</span>
          </div>

          {/* Time indicator */}
          <div className="absolute top-3 right-3 demo-badge">
            ⏱ Peak Hour Analysis
          </div>
        </div>

        {/* Junction list pills */}
        <div className="flex gap-2 mt-3 overflow-x-auto flex-shrink-0 pb-1">
          {mockJunctions.map(j => (
            <button
              key={j.id}
              onClick={() => setSelectedJunction(j)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-all duration-200 ${
                j.id === selectedJunction?.id
                  ? 'border-apex-blue/50 bg-apex-blue/10 text-white'
                  : 'border-surface-border bg-navy-800 text-slate-400 hover:border-slate-500'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: trafficStatusColor(j.currentStatus) }} />
              {j.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* ── Right: Detail panel ── */}
      <div className="w-[320px] flex-shrink-0 border-l border-surface-border p-3 flex flex-col overflow-hidden">
        {selectedJunction ? (
          <JunctionCard junction={selectedJunction} />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <Info size={24} className="text-slate-600 mb-3" />
            <p className="text-sm text-slate-500">Click a junction on the map to view congestion prediction details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrafficIntelligence;
