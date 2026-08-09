// ─────────────────────────────────────────────────────────────
// BangaloreMap — Clean Google Maps–style SVG map
// Google Maps night mode color palette
// ─────────────────────────────────────────────────────────────
import React, { useEffect, useState } from 'react';
import type { Route, Hospital, TrafficSignal } from '../../types';

// Map dimensions
const W = 900, H = 540;

// ── Palette (Google Maps Night) ───────────────────────────────
const C = {
  bg:         '#242f3e',
  landUse:    '#1e2b38',
  road:       '#38414e',
  roadStroke: '#212a37',
  roadHl:     '#4a5568',
  major:      '#4a5163',
  label:      '#8d9199',
  labelFaint: '#5c6370',
  water:      '#17263c',
  park:       '#1d3028',
};

// Roads
const roads = [
  // Major arterials (thick)
  { d: 'M 80 205 L 200 198 L 320 192 L 460 185 L 600 180 L 700 176', label: 'MG Road', lx: 110, ly: 192, major: true },
  { d: 'M 80 255 L 200 248 L 330 242 L 460 236 L 580 230', label: 'Residency Rd', lx: 110, ly: 242, major: true },
  { d: 'M 80 308 L 150 305 L 230 300 L 320 294 L 420 282 L 500 268', label: 'Richmond Road', lx: 95, ly: 296, major: true },
  { d: 'M 185 350 L 280 372 L 385 394 L 490 415 L 610 436 L 730 455', label: 'Hosur Road', lx: 195, ly: 345, major: true },
  { d: 'M 505 72 L 525 130 L 548 192 L 570 255 L 595 318 L 620 382 L 645 445', label: 'Bannerghatta Rd', lx: 550, ly: 68, major: true },
  { d: 'M 710 72 L 748 165 L 778 265 L 800 365 L 795 455', label: 'Outer Ring Rd', lx: 732, ly: 68, major: true },
  { d: 'M 608 72 L 650 130 L 712 205 L 762 280', label: 'Airport Road', lx: 618, ly: 66, major: false },
  { d: 'M 450 268 L 530 300 L 615 330 L 700 360 L 775 390', label: 'Koramangala Rd', lx: 458, ly: 258, major: false },
  // Connectors (minor, no label)
  { d: 'M 200 200 L 205 248', label: '', lx: 0, ly: 0, major: false },
  { d: 'M 320 192 L 325 242', label: '', lx: 0, ly: 0, major: false },
  { d: 'M 460 185 L 462 236', label: '', lx: 0, ly: 0, major: false },
  { d: 'M 150 305 L 185 350', label: '', lx: 0, ly: 0, major: false },
  { d: 'M 280 294 L 280 372', label: '', lx: 0, ly: 0, major: false },
  { d: 'M 420 282 L 385 394', label: '', lx: 0, ly: 0, major: false },
  { d: 'M 595 318 L 615 330', label: '', lx: 0, ly: 0, major: false },
];

// Park / water blocks
const areas = [
  { d: 'M 100 120 L 220 120 L 220 175 L 100 175 Z', fill: C.park, label: 'Cubbon Park', lx: 160, ly: 152 },
  { d: 'M 290 130 L 360 130 L 360 175 L 290 175 Z', fill: C.water, label: 'Ulsoor Lake', lx: 325, ly: 155 },
];

interface BangaloreMapProps {
  selectedRoute: Route | null;
  allRoutes: Route[];
  hospitals: Hospital[];
  signals: TrafficSignal[];
  ambulancePos: { x: number; y: number };
  showAllRoutes?: boolean;
  animateRoute?: boolean;
  onHospitalClick?: (id: string) => void;
  selectedHospitalId?: string | null;
  className?: string;
}

const BangaloreMap: React.FC<BangaloreMapProps> = ({
  selectedRoute, allRoutes, hospitals, signals,
  ambulancePos, showAllRoutes = true, animateRoute = false,
  onHospitalClick, selectedHospitalId, className = '',
}) => {
  const [routeKey, setRouteKey] = useState(0);

  useEffect(() => {
    if (animateRoute) setRouteKey(k => k + 1);
  }, [selectedRoute?.id, animateRoute]);

  const trafficColor = (status: Route['trafficStatus']) => {
    if (status === 'clear')    return '#34a853';
    if (status === 'slow')     return '#fbbc04';
    if (status === 'moderate') return '#fa7b17';
    return '#ea4335';
  };

  return (
    <div className={`map-container ${className}`}>
      <svg width="100%" height="100%" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">

        {/* ── Background ── */}
        <rect width={W} height={H} fill={C.bg} />

        {/* ── Land use areas ── */}
        {areas.map((a, i) => (
          <g key={i}>
            <path d={a.d} fill={a.fill} />
            {a.label && (
              <text x={a.lx} y={a.ly} fill={C.labelFaint} fontSize="8" fontFamily="Inter, sans-serif" textAnchor="middle">{a.label}</text>
            )}
          </g>
        ))}

        {/* ── Road network ── */}
        {roads.map((r, i) => (
          <g key={i}>
            {/* Casing */}
            <path d={r.d} stroke={C.roadStroke} strokeWidth={r.major ? 7 : 4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {/* Surface */}
            <path d={r.d} stroke={C.road} strokeWidth={r.major ? 5 : 2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {r.label && (
              <text x={r.lx} y={r.ly} fill={C.label} fontSize="7.5" fontFamily="Inter, sans-serif">{r.label}</text>
            )}
          </g>
        ))}

        {/* ── Non-recommended / alternate routes (thin, dimmed) ── */}
        {showAllRoutes && allRoutes
          .filter(r => r.id !== selectedRoute?.id && !r.isRecommended)
          .map(route => (
            <path
              key={route.id}
              d={route.svgPath}
              stroke={trafficColor(route.trafficStatus)}
              strokeWidth={3}
              fill="none"
              strokeLinecap="round"
              opacity={0.4}
              strokeDasharray="6 5"
            />
          ))}

        {/* ── Active / recommended route ── */}
        {selectedRoute && (
          <g key={`r-${routeKey}`}>
            {/* White outline for contrast */}
            <path
              d={selectedRoute.svgPath}
              stroke="rgba(255,255,255,0.18)"
              strokeWidth={10}
              fill="none"
              strokeLinecap="round"
            />
            {/* Main route line */}
            <path
              d={selectedRoute.svgPath}
              stroke={selectedRoute.isRecommended ? '#1a73e8' : trafficColor(selectedRoute.trafficStatus)}
              strokeWidth={6}
              fill="none"
              strokeLinecap="round"
              className={animateRoute ? 'route-path-animated' : ''}
            />
            {/* Direction dashes */}
            <path
              d={selectedRoute.svgPath}
              stroke="rgba(255,255,255,0.35)"
              strokeWidth={1.5}
              fill="none"
              strokeLinecap="round"
              strokeDasharray="14 22"
            />
          </g>
        )}

        {/* ── Traffic signals along route ── */}
        {signals.map(s => {
          const col = s.emergencyStatus === 'ready' || s.emergencyStatus === 'cleared' ? '#34a853'
            : s.emergencyStatus === 'preparing' ? '#fbbc04' : '#ea4335';
          return (
            <g key={s.id} transform={`translate(${s.svgPosition.x},${s.svgPosition.y})`}>
              <rect x={-4} y={-14} width={8} height={10} rx={1.5} fill="#1e2533" stroke="rgba(255,255,255,0.15)" strokeWidth={0.5} />
              <circle cx={0} cy={-9} r={2} fill={col} />
              <rect x={-0.5} y={-4} width={1} height={6} fill="rgba(255,255,255,0.3)" />
              {s.emergencyStatus === 'preparing' && (
                <circle cx={0} cy={-9} r={5} fill={col} opacity={0.2} className="animate-ping-slow" />
              )}
            </g>
          );
        })}

        {/* ── Hospital markers ── */}
        {hospitals.map((h, i) => {
          const isSelected = h.id === selectedHospitalId;
          const isBest = i === 0;
          return (
            <g
              key={h.id}
              transform={`translate(${h.svgPosition.x},${h.svgPosition.y})`}
              className="cursor-pointer"
              onClick={() => onHospitalClick?.(h.id)}
            >
              {isSelected && (
                <circle cx={0} cy={0} r={18} fill="rgba(26,115,232,0.15)" className="animate-ping-slow" />
              )}
              {/* Hospital pin */}
              <rect x={-11} y={-11} width={22} height={22} rx={4}
                fill={isBest ? '#1a73e8' : '#38414e'}
                stroke={isSelected ? 'white' : 'rgba(255,255,255,0.2)'}
                strokeWidth={isSelected ? 2 : 1}
              />
              {/* Cross */}
              <rect x={-1.2} y={-7} width={2.4} height={14} rx={0.8} fill="white" opacity={0.95} />
              <rect x={-7} y={-1.2} width={14} height={2.4} rx={0.8} fill="white" opacity={0.95} />
              {/* Name */}
              <text x={0} y={18} textAnchor="middle" fill={C.label} fontSize="7" fontFamily="Inter,sans-serif" fontWeight={isBest ? '600' : '400'}>
                {h.shortName}
              </text>
            </g>
          );
        })}

        {/* ── Ambulance marker ── */}
        <g transform={`translate(${ambulancePos.x},${ambulancePos.y})`} className="ambulance-marker">
          {/* Pulse ring */}
          <circle cx={0} cy={0} r={16} fill="rgba(234,67,53,0.12)" className="animate-ping-slow" />
          {/* Body */}
          <rect x={-12} y={-9} width={24} height={15} rx={4} fill="#ea4335" />
          {/* Cross */}
          <rect x={-1.5} y={-6} width={3} height={9} rx={0.8} fill="white" opacity={0.95} />
          <rect x={-6} y={-2} width={12} height={3} rx={0.8} fill="white" opacity={0.95} />
          {/* Label */}
          <text x={0} y={14} textAnchor="middle" fill="rgba(234,67,53,0.9)" fontSize="6.5" fontFamily="Inter,sans-serif" fontWeight="700">AMB-102</text>
        </g>

        {/* ── Compass ── */}
        <g transform={`translate(${W - 36}, 28)`}>
          <circle cx={0} cy={0} r={12} fill="rgba(30,43,56,0.85)" />
          <text x={0} y={-3} textAnchor="middle" fill="rgba(234,67,53,0.9)" fontSize="7" fontFamily="Inter,sans-serif" fontWeight="700">N</text>
          <text x={0} y={9} textAnchor="middle" fill={C.labelFaint} fontSize="6" fontFamily="Inter,sans-serif">S</text>
        </g>

        {/* ── DEMO watermark ── */}
        <text x={W/2} y={H-8} textAnchor="middle" fill="rgba(141,145,153,0.08)" fontSize="9" fontFamily="Inter,sans-serif" fontWeight="700" letterSpacing="4">
          APEX DEMO — SIMULATED MAP
        </text>
      </svg>

      {/* ── Legend ── */}
      <div className="absolute bottom-4 right-4 float-card px-3 py-2">
        <p className="text-2xs font-semibold text-app-muted mb-1.5 uppercase tracking-wide">Route</p>
        <div className="space-y-1">
          {[
            { color: '#1a73e8', label: 'APEX route', solid: true },
            { color: '#fa7b17', label: 'Alternate', solid: false },
            { color: '#ea4335', label: 'Congested', solid: false },
          ].map(({ color, label, solid }) => (
            <div key={label} className="flex items-center gap-2">
              <div className="h-0.5 w-5 rounded" style={{ backgroundColor: color, opacity: solid ? 1 : 0.6 }} />
              <span className="text-2xs text-app-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BangaloreMap;
