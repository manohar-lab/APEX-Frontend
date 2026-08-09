// ─────────────────────────────────────────────────────────────
// EmergencyNavigation — Map-first dashboard
// Floating panels, progressive disclosure
// ─────────────────────────────────────────────────────────────
import React, { useState, useCallback, useEffect, useRef } from 'react';
import {
  Play, Square, ChevronDown, ChevronUp,
  Navigation2, Clock, CheckCircle2,
  X, Zap, Brain, Radio
} from 'lucide-react';

import LeafletMap from '../components/map/LeafletMap';
import RouteAlertModal from '../components/emergency/RouteAlertModal';
import SimulationTimeline from '../components/simulation/SimulationTimeline';

import realHospitalsJson from '../data/hospitals.json';
import { fetchOSRMRoute, type OSRMRouteResult } from '../services/osrm';
import { mockRoutes } from '../data/mockRoutes';
import type { AmbulanceState, SimulationStep, RouteAlert, Hospital, Route } from '../types';

const realHospitals = realHospitalsJson as unknown as Hospital[];

// ── Simulation steps ───────────────────────────────────────────
const buildSimSteps = (): SimulationStep[] => [
  { id: 's1',  label: 'Emergency Detected',              detail: 'AMB-102 — Priority 1 Emergency',         status: 'pending', type: 'info' },
  { id: 's2',  label: 'Hospital Identified',             detail: 'Apollo Hospitals — 3.2 km',              status: 'pending', type: 'info' },
  { id: 's3',  label: 'Routes Calculated',               detail: '3 routes evaluated by APEX',             status: 'pending', type: 'route' },
  { id: 's4',  label: 'Congestion on Route B',           detail: 'Silk Board — +8 min delay',              status: 'pending', type: 'warning' },
  { id: 's5',  label: 'Route A Selected',                detail: 'Lowest predicted delay: +1 min',         status: 'pending', type: 'route' },
  { id: 's6',  label: 'Signal Priority Requested',       detail: 'Richmond Road Junction (420 m)',          status: 'pending', type: 'info' },
  { id: 's7',  label: 'Ambulance Approaching Signal',    detail: 'ETA to signal: 52 seconds',              status: 'pending', type: 'info' },
  { id: 's8',  label: 'Signal Cleared',                  detail: 'Road prepared for ambulance',            status: 'pending', type: 'info' },
  { id: 's9',  label: '⚠ New Congestion Detected',       detail: 'Silk Board — route change suggested',    status: 'pending', type: 'warning' },
  { id: 's10', label: 'Switched to Route B',             detail: 'Saving 4 minutes — ETA: 12 min',         status: 'pending', type: 'route' },
  { id: 's11', label: 'Hospital Reached',                detail: 'Apollo Hospitals — Emergency team ready', status: 'pending', type: 'info' },
];

const routeAlert: RouteAlert = {
  junction: 'Silk Board Junction',
  predictedDelay: 8,
  currentRoute: 'Route A',
  recommendedRoute: 'Route B',
  currentEta: 16,
  alternativeEta: 12,
  timeSaved: 4,
};

const ambulanceInitPos = { lat: 12.9716, lng: 77.5946 }; // Central Bangalore (MG Road)

// ─────────────────────────────────────────────────────────────
// Sub-components (inline for locality)
// ─────────────────────────────────────────────────────────────

// Compact Emergency Info Card (floating, top-left of map)
const EmergencyInfoCard: React.FC<{
  ambulance: AmbulanceState;
  hospital: Hospital | null;
  eta: number;
  distance: number;
}> = ({ ambulance, hospital, eta, distance }) => (
  <div className="map-panel top-3 left-3 w-56">
    {/* Emergency strip */}
    <div className="flex items-center gap-2 px-3 py-2 bg-emergency border-b border-emergency-bg-border">
      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse-dot" />
      <span className="text-xs font-bold text-white uppercase tracking-wide">Emergency Active</span>
    </div>
    <div className="px-3 py-2.5 space-y-2">
      {/* Ambulance */}
      <div className="flex items-center gap-2">
        <Radio size={13} className="text-app-muted flex-shrink-0" />
        <span className="text-sm font-bold text-app-text">{ambulance.id}</span>
        <span className="ml-auto text-xs text-emergency font-semibold">Critical</span>
      </div>
      <div className="divider" />
      {/* From → To */}
      <div className="space-y-1.5 text-xs">
        <div>
          <span className="text-app-muted">From</span>
          <p className="font-semibold text-app-text mt-0.5">{ambulance.currentLocation}</p>
        </div>
        <div>
          <span className="text-app-muted">To</span>
          <p className="font-semibold text-app-text mt-0.5">{hospital?.name ?? '—'}</p>
        </div>
      </div>
      <div className="divider" />
      {/* ETA + Distance */}
      <div className="grid grid-cols-2">
        <div>
          <p className="text-2xs text-app-muted">ETA</p>
          <p className="text-lg font-bold text-app-text tabular-nums">{eta} <span className="text-xs font-normal text-app-muted">min</span></p>
        </div>
        <div>
          <p className="text-2xs text-app-muted">Distance</p>
          <p className="text-lg font-bold text-app-text tabular-nums">{distance} <span className="text-xs font-normal text-app-muted">km</span></p>
        </div>
      </div>
    </div>
  </div>
);

// Hospital popup (shown on map when hospital marker is clicked)
const HospitalPopup: React.FC<{
  hospital: Hospital;
  onSelect: (id: string) => void;
  onClose: () => void;
  isSelected: boolean;
}> = ({ hospital, onSelect, onClose, isSelected }) => {
  const statusColors: Record<string, string> = {
    clear: 'text-traffic-clear',
    slow: 'text-traffic-slow',
    moderate: 'text-traffic-moderate',
    heavy: 'text-traffic-heavy',
  };

  return (
    <div
      className="map-panel bottom-[calc(50%+24px)] left-1/2 -translate-x-1/2 w-56 popup-arrow slide-up"
      style={{ position: 'absolute', bottom: '55%', left: '50%', transform: 'translateX(-50%)' }}
    >
      <div className="px-3 pt-3 pb-2">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-sm font-bold text-app-text leading-tight pr-2">{hospital.name}</h3>
          <button onClick={onClose} className="text-app-muted hover:text-app-text flex-shrink-0">
            <X size={14} />
          </button>
        </div>
        <div className="flex items-center gap-3 text-xs text-app-muted mb-2">
          <span>{hospital.distance} km</span>
          <span>·</span>
          <span className="flex items-center gap-1">
            <Clock size={10} />
            {hospital.eta} min
          </span>
          <span>·</span>
          <span className={statusColors[hospital.trafficStatus] ?? 'text-app-muted'}>{hospital.trafficStatus}</span>
        </div>
        {hospital.emergencyAvailable && (
          <div className="flex items-center gap-1 text-xs text-traffic-clear mb-2">
            <CheckCircle2 size={11} />
            Emergency Dept Available
          </div>
        )}
        <div className="flex items-center gap-2 text-xs text-app-muted mb-3">
          <div className="flex-1 h-1 bg-app-bg rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${hospital.bedAvailability}%`,
                backgroundColor: hospital.bedAvailability > 60 ? '#34a853' : hospital.bedAvailability > 30 ? '#fbbc04' : '#ea4335',
              }}
            />
          </div>
          <span className="flex-shrink-0">{hospital.bedAvailability}% beds</span>
        </div>
        <button
          onClick={() => onSelect(hospital.id)}
          className={`w-full py-2 rounded-lg text-xs font-semibold transition-colors ${
            isSelected ? 'bg-traffic-clear text-white' : 'btn-primary justify-center'
          }`}
        >
          {isSelected ? '✓ Selected' : 'SELECT'}
        </button>
      </div>
    </div>
  );
};

// Compact Route Bottom Panel
const RoutePanel: React.FC<{
  route: Route;
  allRoutes: Route[];
  selectedRouteId: string;
  onSelectRoute: (id: string) => void;
  onNavigate: () => void;
}> = ({ route, allRoutes, selectedRouteId, onSelectRoute, onNavigate }) => {
  const [showReasoning, setShowReasoning] = useState(false);

  return (
    <div className="map-panel bottom-3 left-1/2 -translate-x-1/2 w-[440px] slide-up" style={{ position: 'absolute', bottom: '12px', left: '50%', transform: 'translateX(-50%)' }}>
      <div className="p-3">
        {/* Route selector tabs */}
        <div className="flex gap-1 mb-3">
          {allRoutes.map(r => {
            const statusColors: Record<string, string> = {
              clear: 'text-traffic-clear', slow: 'text-traffic-slow',
              moderate: 'text-traffic-moderate', heavy: 'text-traffic-heavy',
            };
            const isActive = r.id === selectedRouteId;
            return (
              <button
                key={r.id}
                onClick={() => onSelectRoute(r.id)}
                className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all border ${
                  isActive
                    ? r.isRecommended
                      ? 'bg-primary text-white border-primary'
                      : 'bg-app-text text-white border-app-text'
                    : 'bg-app-bg text-app-muted border-app-border hover:border-app-muted'
                }`}
              >
                <div className="flex items-center justify-center gap-1">
                  {r.isRecommended && isActive && <Zap size={10} />}
                  {r.label}
                </div>
                {isActive && (
                  <div className={`text-2xs mt-0.5 ${isActive && r.isRecommended ? 'text-blue-100' : isActive ? 'text-gray-300' : statusColors[r.trafficStatus]}`}>
                    {r.eta} min · {r.distance} km
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected route detail */}
        <div className="flex items-center gap-4 mb-3">
          <div>
            <div className="flex items-center gap-1.5">
              {route.isRecommended && (
                <span className="text-2xs font-bold text-primary uppercase tracking-wide bg-primary-bg px-1.5 py-0.5 rounded">APEX Pick</span>
              )}
              <span className="text-sm font-bold text-app-text">{route.label}</span>
            </div>
            <div className="flex items-center gap-3 mt-1 text-xs text-app-muted">
              <span className="flex items-center gap-1"><Navigation2 size={10} />{route.distance} km</span>
              <span className="flex items-center gap-1"><Clock size={10} />{route.eta} min</span>
              <span className="flex items-center gap-1">
                <Brain size={10} />
                <span className={route.predictedDelay > 4 ? 'text-traffic-heavy' : route.predictedDelay > 2 ? 'text-traffic-moderate' : 'text-traffic-clear'}>
                  +{route.predictedDelay} min predicted delay
                </span>
              </span>
              {route.signalsCoordinated > 0 && (
                <span className="flex items-center gap-1 text-primary">
                  <Radio size={10} />{route.signalsCoordinated} signals
                </span>
              )}
            </div>
          </div>
          <button onClick={onNavigate} className="btn-primary ml-auto flex-shrink-0">
            <Navigation2 size={14} />
            Navigate
          </button>
        </div>

        {/* Why this route — expandable */}
        {route.isRecommended && route.reasoning.length > 0 && (
          <div>
            <button
              onClick={() => setShowReasoning(v => !v)}
              className="flex items-center gap-1 text-xs text-primary hover:text-primary-dark transition-colors"
            >
              <Brain size={11} />
              Why this route?
              {showReasoning ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
            </button>
            {showReasoning && (
              <div className="mt-2 pt-2 border-t border-app-border space-y-1 slide-up">
                {route.reasoning.map((r, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-app-muted">
                    <CheckCircle2 size={11} className="text-traffic-clear flex-shrink-0" />
                    {r}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Demo control (small floating, bottom-left)
const DemoControl: React.FC<{
  isSimulating: boolean;
  simStep: number;
  simSteps: SimulationStep[];
  onStart: () => void;
  onStop: () => void;
}> = ({ isSimulating, simStep, simSteps, onStart, onStop }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="map-panel bottom-3 left-3 w-48 slide-up" style={{ position: 'absolute', bottom: '12px', left: '12px' }}>
      <div className="px-3 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="demo-badge text-2xs">DEMO</span>
            <span className="text-xs font-semibold text-app-text">Simulation</span>
          </div>
          {simStep >= 0 && (
            <button onClick={() => setExpanded(v => !v)} className="btn-icon w-6 h-6">
              {expanded ? <ChevronDown size={12} /> : <ChevronUp size={12} />}
            </button>
          )}
        </div>

        {!isSimulating ? (
          <button onClick={onStart} className="btn-primary w-full justify-center mt-2 text-xs py-1.5">
            <Play size={11} />
            Start Demo
          </button>
        ) : (
          <button onClick={onStop} className="w-full mt-2 py-1.5 rounded-lg text-xs font-semibold text-emergency border border-emergency-bg-border bg-emergency-bg hover:bg-red-100 transition-colors flex items-center justify-center gap-1">
            <Square size={11} />
            Stop
          </button>
        )}

        {/* Progress bar */}
        {simStep >= 0 && (
          <div className="mt-2">
            <div className="h-1 bg-app-bg rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${((simStep + 1) / simSteps.length) * 100}%` }}
              />
            </div>
            <p className="text-2xs text-app-muted mt-1">
              Step {Math.min(simStep + 1, simSteps.length)} / {simSteps.length}
            </p>
          </div>
        )}
      </div>

      {/* Timeline expansion */}
      {simStep >= 0 && expanded && (
        <div className="border-t border-app-border px-3 py-2 max-h-48 overflow-y-auto slide-up">
          <SimulationTimeline steps={simSteps} />
        </div>
      )}
    </div>
  );
};


// ─────────────────────────────────────────────────────────────
// Main Page
// ─────────────────────────────────────────────────────────────
const EmergencyNavigation: React.FC = () => {
  const [selectedHospitalId, setSelectedHospitalId] = useState<string>(realHospitals[0]?.id ?? 'hosp-0');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('route-a');
  const [popupHospitalId, setPopupHospitalId] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simSteps, setSimSteps] = useState<SimulationStep[]>(buildSimSteps());
  const [simStep, setSimStep] = useState(-1);
  const [showAlert, setShowAlert] = useState(false);
  const [ambulancePos, setAmbulancePos] = useState(ambulanceInitPos);
  const [eta, setEta] = useState(12);
  const [osrmRoute, setOsrmRoute] = useState<OSRMRouteResult | null>(null);
  const simRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectedHospital = realHospitals.find((h: any) => h.id === selectedHospitalId) ?? realHospitals[0];
  const selectedRoute = mockRoutes.find(r => r.id === selectedRouteId) ?? mockRoutes[0];
  const popupHospital = popupHospitalId ? realHospitals.find((h: any) => h.id === popupHospitalId) : null;

  // Fetch OSRM Route when hospital or ambulance moves
  useEffect(() => {
    if (!selectedHospital) return;
    
    let isMounted = true;
    const fetchRoute = async () => {
      const result = await fetchOSRMRoute(
        ambulancePos,
        { lat: selectedHospital.coordinates.lat, lng: selectedHospital.coordinates.lng }
      );
      if (isMounted && result) {
        setOsrmRoute(result);
        setEta(Math.ceil(result.duration / 60)); // Update ETA based on real route
      }
    };
    
    fetchRoute();
    
    return () => { isMounted = false; };
  }, [selectedHospitalId, ambulancePos.lat, ambulancePos.lng]);

  const ambulanceState: AmbulanceState = {
    id: 'AMB-102',
    currentLocation: 'Richmond Road',
    patientStatus: 'critical',
    isEmergencyActive: true,
    selectedHospitalId,
    selectedRouteId,
    svgPosition: { x: 0, y: 0 },
  };

  // ── Simulation ──────────────────────────────────────────────
  const advanceStep = useCallback((idx: number, steps: SimulationStep[]) => {
    if (idx >= steps.length) { setIsSimulating(false); return; }
    const updated = steps.map((s, i) => ({
      ...s,
      status: i < idx ? 'completed' as const : i === idx ? 'active' as const : 'pending' as const,
    }));
    setSimSteps(updated);
    setSimStep(idx);

    if (idx === 2) { /* fetch routes */ }
    if (idx === 4) { setSelectedRouteId('route-a'); }
    if (idx === 6) { setAmbulancePos({ lat: 12.9730, lng: 77.5960 }); setEta(11); }
    if (idx === 8) { setShowAlert(true); return; }
    if (idx === 9) { setSelectedRouteId('route-b'); setEta(12); }
    if (idx === 10) { setAmbulancePos({ lat: 12.9750, lng: 77.5980 }); setEta(8); }

    const delay = idx < 3 ? 1800 : 2200;
    simRef.current = setTimeout(() => advanceStep(idx + 1, updated), delay);
  }, []);

  const startSimulation = () => {
    const fresh = buildSimSteps();
    setSimSteps(fresh); setSimStep(-1); setShowAlert(false);
    setAmbulancePos(ambulanceInitPos); setEta(12); setIsSimulating(true);
    simRef.current = setTimeout(() => advanceStep(0, fresh), 400);
  };

  const stopSimulation = () => {
    if (simRef.current) clearTimeout(simRef.current);
    setIsSimulating(false); setSimSteps(buildSimSteps()); setSimStep(-1);
    setShowAlert(false); setAmbulancePos(ambulanceInitPos); setEta(12);
  };

  const handleSwitchRoute = () => {
    setShowAlert(false);
    const upd = simSteps.map((s, i) => ({
      ...s,
      status: i < 9 ? 'completed' as const : i === 9 ? 'active' as const : 'pending' as const,
    }));
    setSimSteps(upd); setSimStep(9);
    setSelectedRouteId('route-b'); setEta(12);
    simRef.current = setTimeout(() => advanceStep(10, upd), 2200);
  };

  const handleKeepRoute = () => {
    setShowAlert(false);
    setEta(16);
    setSimSteps(prev => prev.map(s => ({ ...s, status: 'completed' as const })));
    setIsSimulating(false);
  };

  useEffect(() => () => { if (simRef.current) clearTimeout(simRef.current); }, []);

  const handleHospitalClick = (id: string) => {
    setPopupHospitalId(prev => prev === id ? null : id);
  };

  return (
    <div className="relative flex-1 overflow-hidden page-enter" style={{ background: '#242f3e' }}>
      {/* ── Full-screen map ── */}
      <LeafletMap
        ambulancePos={ambulancePos}
        hospitals={realHospitals as any}
        selectedHospitalId={selectedHospitalId}
        onHospitalClick={handleHospitalClick}
        osrmRouteCoords={osrmRoute?.coordinates ?? []}
        className="absolute inset-0 w-full h-full z-0"
        theme="dark" // Matches the dark app theme better
      />

      {/* ── Floating: Emergency info card (top-left) ── */}
      <EmergencyInfoCard
        ambulance={ambulanceState}
        hospital={selectedHospital}
        eta={eta}
        distance={selectedRoute.distance}
      />

      {/* ── Floating: Hospital popup ── */}
      {popupHospital && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="pointer-events-auto">
            <HospitalPopup
              hospital={popupHospital}
              onSelect={(id) => { setSelectedHospitalId(id); setPopupHospitalId(null); }}
              onClose={() => setPopupHospitalId(null)}
              isSelected={popupHospital.id === selectedHospitalId}
            />
          </div>
        </div>
      )}

      {/* ── Floating: Route panel (bottom-center) ── */}
      <RoutePanel
        route={selectedRoute}
        allRoutes={mockRoutes}
        selectedRouteId={selectedRouteId}
        onSelectRoute={setSelectedRouteId}
        onNavigate={() => {}}
      />

      {/* ── Floating: Demo control (bottom-left) ── */}
      <DemoControl
        isSimulating={isSimulating}
        simStep={simStep}
        simSteps={simSteps}
        onStart={startSimulation}
        onStop={stopSimulation}
      />

      {/* ── Route alert modal ── */}
      <RouteAlertModal
        alert={routeAlert}
        isOpen={showAlert}
        onSwitchRoute={handleSwitchRoute}
        onKeepCurrent={handleKeepRoute}
      />
    </div>
  );
};

export default EmergencyNavigation;
