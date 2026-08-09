// ============================================================
// BangaloreMap — Custom SVG map visualization
// Depicts key roads, junctions, and emergency route corridor
// ============================================================
import React, { useEffect, useState } from 'react';
import type { Route, Hospital, TrafficSignal } from '../../types';

interface BangaloreMapProps {
  selectedRoute: Route | null;
  allRoutes: Route[];
  hospitals: Hospital[];
  signals: TrafficSignal[];
  ambulancePos: { x: number; y: number };
  showAllRoutes?: boolean;
  animateRoute?: boolean;
  className?: string;
}

// Map dimensions
const W = 900;
const H = 520;

// Road definitions for Bangalore's major corridors
const roads = [
  // Major roads
  { id: 'mg-road', path: 'M 100 220 L 200 210 L 300 205 L 400 200 L 500 195 L 620 190', label: 'MG Road', lx: 130, ly: 205 },
  { id: 'residency', path: 'M 100 270 L 200 260 L 320 255 L 440 248 L 560 242', label: 'Residency Road', lx: 130, ly: 256 },
  { id: 'richmond', path: 'M 100 320 L 140 318 L 200 315 L 270 310 L 340 305 L 400 295 L 460 280', label: 'Richmond Road', lx: 115, ly: 308 },
  { id: 'hosur', path: 'M 200 360 L 280 380 L 380 400 L 480 420 L 580 440 L 700 460 L 800 475', label: 'Hosur Road', lx: 210, ly: 356 },
  { id: 'bannerghatta', path: 'M 500 80 L 520 130 L 545 190 L 565 250 L 590 310 L 610 370 L 635 430', label: 'Bannerghatta Rd', lx: 548, ly: 75 },
  { id: 'outer-ring', path: 'M 720 100 L 760 180 L 790 280 L 810 380 L 800 470', label: 'Outer Ring Road', lx: 745, ly: 90 },
  { id: 'airport-road', path: 'M 600 80 L 650 130 L 710 200 L 760 280', label: 'HAL Airport Road', lx: 615, ly: 72 },
  { id: 'koramangala', path: 'M 450 280 L 520 310 L 600 340 L 680 370 L 760 395', label: 'Koramangala Rd', lx: 460, ly: 268 },
  // Minor connectors
  { id: 'c1', path: 'M 200 215 L 220 315', label: '', lx: 0, ly: 0 },
  { id: 'c2', path: 'M 400 200 L 410 295', label: '', lx: 0, ly: 0 },
  { id: 'c3', path: 'M 560 195 L 580 310 L 610 380', label: '', lx: 0, ly: 0 },
  { id: 'c4', path: 'M 300 205 L 305 255', label: '', lx: 0, ly: 0 },
  { id: 'c5', path: 'M 450 248 L 460 280', label: '', lx: 0, ly: 0 },
  { id: 'c6', path: 'M 720 100 L 700 460', label: '', lx: 0, ly: 0, isDashed: true },
  { id: 'c7', path: 'M 140 320 L 200 360', label: '', lx: 0, ly: 0 },
  { id: 'c8', path: 'M 270 310 L 280 380', label: '', lx: 0, ly: 0 },
  { id: 'c9', path: 'M 380 295 L 385 400', label: '', lx: 0, ly: 0 },
  { id: 'c10', path: 'M 800 180 L 860 200', label: '', lx: 0, ly: 0 },
];

// Junction markers
const junctions = [
  { id: 'j1', x: 200, y: 215, label: 'Trinity Circle' },
  { id: 'j2', x: 400, y: 200, label: 'MG Road' },
  { id: 'j3', x: 560, y: 195, label: 'Indiranagar' },
  { id: 'j4', x: 300, y: 255, label: 'Residency Jn' },
  { id: 'j5', x: 340, y: 305, label: 'Richmond' },
  { id: 'j6', x: 580, y: 315, label: 'Koramangala' },
  { id: 'j7', x: 720, y: 400, label: 'Silk Board' },
  { id: 'j8', x: 760, y: 280, label: 'Whitefield' },
];

// Area labels
const areaLabels = [
  { x: 150, y: 150, label: 'Cubbon Park', faint: true },
  { x: 280, y: 420, label: 'BTM Layout', faint: true },
  { x: 520, y: 130, label: 'Indiranagar', faint: false },
  { x: 560, y: 370, label: 'Koramangala', faint: false },
  { x: 680, y: 430, label: 'Electronic City', faint: true },
  { x: 380, y: 150, label: 'Ulsoor', faint: true },
  { x: 720, y: 120, label: 'Whitefield', faint: false },
  { x: 130, y: 380, label: 'Jayanagar', faint: true },
];

const BangaloreMap: React.FC<BangaloreMapProps> = ({
  selectedRoute,
  allRoutes,
  hospitals,
  signals,
  ambulancePos,
  showAllRoutes = true,
  animateRoute = false,
  className = '',
}) => {
  const [routeKey, setRouteKey] = useState(0);

  useEffect(() => {
    if (animateRoute) setRouteKey(k => k + 1);
  }, [selectedRoute?.id, animateRoute]);

  return (
    <div className={`map-container relative overflow-hidden rounded-xl border border-surface-border ${className}`}>
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-full"
      >
        {/* ── Background blocks (city areas) ── */}
        <rect x="80" y="100" width="200" height="160" rx="4" fill="rgba(15,31,61,0.6)" stroke="rgba(30,58,110,0.2)" strokeWidth="0.5" />
        <rect x="400" y="100" width="280" height="200" rx="4" fill="rgba(15,31,61,0.5)" stroke="rgba(30,58,110,0.2)" strokeWidth="0.5" />
        <rect x="280" y="340" width="320" height="150" rx="4" fill="rgba(15,31,61,0.45)" stroke="rgba(30,58,110,0.2)" strokeWidth="0.5" />
        <rect x="680" y="100" width="200" height="380" rx="4" fill="rgba(15,31,61,0.4)" stroke="rgba(30,58,110,0.2)" strokeWidth="0.5" />

        {/* ── Road network (base layer) ── */}
        {roads.map(road => (
          <g key={road.id}>
            {/* Road casing */}
            <path
              d={road.path}
              stroke="rgba(30,58,110,0.6)"
              strokeWidth={road.id.startsWith('c') ? 4 : 6}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={road.isDashed ? '8 6' : undefined}
            />
            {/* Road surface */}
            <path
              d={road.path}
              stroke="rgba(22,41,82,0.9)"
              strokeWidth={road.id.startsWith('c') ? 2.5 : 4}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Road label */}
            {road.label && (
              <text x={road.lx} y={road.ly} fill="rgba(100,116,139,0.7)" fontSize="8" fontFamily="Inter, sans-serif">
                {road.label}
              </text>
            )}
          </g>
        ))}

        {/* ── Non-recommended routes (dimmed) ── */}
        {showAllRoutes && allRoutes
          .filter(r => !r.isRecommended && r.id !== selectedRoute?.id)
          .map(route => (
            <path
              key={route.id}
              d={route.svgPath}
              stroke={route.color}
              strokeWidth={3}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.25}
              strokeDasharray="6 4"
            />
          ))}

        {/* ── Selected / recommended route ── */}
        {selectedRoute && (
          <g>
            {/* Glow layer */}
            <path
              key={`glow-${routeKey}`}
              d={selectedRoute.svgPath}
              stroke={selectedRoute.color}
              strokeWidth={12}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.08}
            />
            {/* Main route */}
            <path
              key={`route-${routeKey}`}
              d={selectedRoute.svgPath}
              stroke={selectedRoute.color}
              strokeWidth={4.5}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={0.95}
              className={animateRoute ? 'route-path-animated' : ''}
            />
            {/* Animated dashes on top */}
            <path
              key={`dash-${routeKey}`}
              d={selectedRoute.svgPath}
              stroke="rgba(255,255,255,0.3)"
              strokeWidth={1.5}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="10 20"
              className={animateRoute ? 'route-path-animated' : ''}
            />
          </g>
        )}

        {/* ── Junction dots ── */}
        {junctions.map(j => (
          <g key={j.id}>
            <circle cx={j.x} cy={j.y} r={4} fill="rgba(22,41,82,0.95)" stroke="rgba(30,58,110,0.8)" strokeWidth={1.5} />
            <circle cx={j.x} cy={j.y} r={2} fill="rgba(100,116,139,0.6)" />
          </g>
        ))}

        {/* ── Traffic Signals on route ── */}
        {signals.map(signal => {
          const color =
            signal.emergencyStatus === 'ready' || signal.emergencyStatus === 'cleared' ? '#22c55e' :
            signal.emergencyStatus === 'preparing' ? '#f59e0b' :
            '#ef4444';
          return (
            <g key={signal.id} transform={`translate(${signal.svgPosition.x}, ${signal.svgPosition.y})`}>
              {/* Signal pole */}
              <rect x={-1} y={-8} width={2} height={8} fill="rgba(100,116,139,0.6)" />
              {/* Signal head */}
              <rect x={-5} y={-16} width={10} height={10} rx={2} fill="#0f1f3d" stroke="rgba(30,58,110,0.8)" strokeWidth={1} />
              <circle cx={0} cy={-11} r={2.5} fill={color} opacity={0.9} />
              {signal.emergencyStatus === 'preparing' && (
                <circle cx={0} cy={-11} r={5} fill={color} opacity={0.2} className="animate-ping-slow" />
              )}
            </g>
          );
        })}

        {/* ── Hospital markers ── */}
        {hospitals.map((hospital, idx) => {
          const isSelected = idx === 0;
          const pos = hospital.svgPosition;
          return (
            <g key={hospital.id} transform={`translate(${pos.x}, ${pos.y})`}>
              {/* Glow for selected */}
              {isSelected && (
                <circle cx={0} cy={0} r={18} fill="rgba(37,99,235,0.12)" className="animate-ping-slow" />
              )}
              {/* Hospital cross */}
              <rect x={-12} y={-12} width={24} height={24} rx={4}
                fill={isSelected ? '#1d4ed8' : '#0f1f3d'}
                stroke={isSelected ? '#3b82f6' : '#1e3a6e'}
                strokeWidth={isSelected ? 1.5 : 1}
              />
              <rect x={-1.5} y={-7} width={3} height={14} rx={1} fill="white" opacity={0.9} />
              <rect x={-7} y={-1.5} width={14} height={3} rx={1} fill="white" opacity={0.9} />
              {/* Name label */}
              <text x={0} y={20} textAnchor="middle" fill={isSelected ? '#93c5fd' : '#64748b'} fontSize="7" fontFamily="Inter, sans-serif" fontWeight="600">
                {hospital.shortName}
              </text>
            </g>
          );
        })}

        {/* ── Area labels ── */}
        {areaLabels.map((lbl, i) => (
          <text key={i} x={lbl.x} y={lbl.y} fill={lbl.faint ? 'rgba(71,85,105,0.5)' : 'rgba(100,116,139,0.75)'} fontSize={lbl.faint ? "8" : "9"} fontFamily="Inter, sans-serif" textAnchor="middle">
            {lbl.label}
          </text>
        ))}

        {/* ── Ambulance marker ── */}
        <g transform={`translate(${ambulancePos.x}, ${ambulancePos.y})`} className="ambulance-marker">
          {/* Outer pulse ring */}
          <circle cx={0} cy={0} r={20} fill="rgba(239,68,68,0.07)" className="animate-ping-slow" />
          {/* Inner glow */}
          <circle cx={0} cy={0} r={14} fill="rgba(239,68,68,0.12)" />
          {/* Marker body */}
          <rect x={-11} y={-9} width={22} height={14} rx={3} fill="#ef4444" />
          {/* Ambulance cross */}
          <rect x={-1.2} y={-6} width={2.4} height={8} rx={0.8} fill="white" opacity={0.95} />
          <rect x={-5} y={-2} width={10} height={2.4} rx={0.8} fill="white" opacity={0.95} />
          {/* Label */}
          <text x={0} y={12} textAnchor="middle" fill="#f87171" fontSize="6.5" fontFamily="Inter, sans-serif" fontWeight="800">
            AMB-102
          </text>
        </g>

        {/* ── Compass ── */}
        <g transform={`translate(${W - 40}, 30)`}>
          <circle cx={0} cy={0} r={14} fill="rgba(10,22,40,0.8)" stroke="rgba(30,58,110,0.6)" strokeWidth={1} />
          <text x={0} y={-4} textAnchor="middle" fill="rgba(239,68,68,0.8)" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="700">N</text>
          <line x1={0} y1={-1} x2={0} y2={5} stroke="rgba(100,116,139,0.5)" strokeWidth={1} />
          <text x={0} y={11} textAnchor="middle" fill="rgba(100,116,139,0.5)" fontSize="6" fontFamily="Inter, sans-serif">S</text>
          <text x={-8} y={4} textAnchor="middle" fill="rgba(100,116,139,0.5)" fontSize="6" fontFamily="Inter, sans-serif">W</text>
          <text x={8} y={4} textAnchor="middle" fill="rgba(100,116,139,0.5)" fontSize="6" fontFamily="Inter, sans-serif">E</text>
        </g>

        {/* ── Scale bar ── */}
        <g transform={`translate(30, ${H - 24})`}>
          <line x1={0} y1={0} x2={60} y2={0} stroke="rgba(100,116,139,0.5)" strokeWidth={1} />
          <line x1={0} y1={-3} x2={0} y2={3} stroke="rgba(100,116,139,0.5)" strokeWidth={1} />
          <line x1={60} y1={-3} x2={60} y2={3} stroke="rgba(100,116,139,0.5)" strokeWidth={1} />
          <text x={30} y={-5} textAnchor="middle" fill="rgba(100,116,139,0.6)" fontSize="7" fontFamily="Inter, sans-serif">2 km</text>
        </g>

        {/* ── DEMO watermark ── */}
        <text x={W / 2} y={H - 8} textAnchor="middle" fill="rgba(37,99,235,0.12)" fontSize="8" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="3">
          APEX DEMO VISUALIZATION — NOT A REAL MAP
        </text>
      </svg>

      {/* ── Overlay: Legend ── */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-1.5 bg-navy-900/90 border border-surface-border rounded-lg p-3">
        <p className="text-[9px] text-slate-500 uppercase tracking-wide font-bold mb-0.5">Legend</p>
        {[
          { color: '#2563eb', label: 'APEX Route' },
          { color: '#f97316', label: 'Alt Route' },
          { color: '#ef4444', label: 'Congested' },
          { color: '#22c55e', label: 'Clear' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2">
            <div className="w-5 h-0.5 rounded" style={{ backgroundColor: color }} />
            <span className="text-[9px] text-slate-400">{label}</span>
          </div>
        ))}
        <div className="flex items-center gap-2 mt-1">
          <div className="w-4 h-4 rounded bg-emergency-red flex items-center justify-center">
            <span className="text-white text-[6px] font-bold">+</span>
          </div>
          <span className="text-[9px] text-slate-400">Hospital</span>
        </div>
      </div>

      {/* ── DEMO badge ── */}
      <div className="absolute top-3 right-3">
        <span className="demo-badge">Demo Visualization</span>
      </div>
    </div>
  );
};

export default BangaloreMap;
