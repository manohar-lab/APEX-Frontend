// ============================================================
// EmergencyNavigation — Primary APEX dashboard
// ============================================================
import React, { useState, useCallback, useEffect, useRef } from 'react';
import { Play, Square, RotateCcw, Zap } from 'lucide-react';

import BangaloreMap from '../components/map/BangaloreMap';
import EmergencyCard from '../components/emergency/EmergencyCard';
import RouteCard from '../components/emergency/RouteCard';
import RouteExplanation from '../components/emergency/RouteExplanation';
import HospitalPanel from '../components/emergency/HospitalPanel';
import RouteAlertModal from '../components/emergency/RouteAlertModal';
import SimulationTimeline from '../components/simulation/SimulationTimeline';

import { mockHospitals } from '../data/mockHospitals';
import { mockRoutes } from '../data/mockRoutes';
import { mockSignals } from '../data/mockSignals';
import type { AmbulanceState, SimulationStep, RouteAlert } from '../types';

// ── Initial simulation steps ─────────────────────────────
const buildSimSteps = (): SimulationStep[] => [
  { id: 's1', label: 'Emergency Detected', detail: 'AMB-102 — Priority 1 Emergency', status: 'pending', type: 'info' },
  { id: 's2', label: 'Nearest Hospital Identified', detail: 'Apollo Hospitals — 3.2 km', status: 'pending', type: 'info' },
  { id: 's3', label: 'Routes Calculated', detail: '3 routes evaluated by APEX', status: 'pending', type: 'route' },
  { id: 's4', label: 'Congestion Detected on Route B', detail: 'Silk Board — +8 min delay', status: 'pending', type: 'warning' },
  { id: 's5', label: 'Route A Selected by APEX', detail: 'Lowest delay: +1 min predicted', status: 'pending', type: 'route' },
  { id: 's6', label: 'Signal Priority Requested', detail: 'Richmond Road Junction (420m)', status: 'pending', type: 'info' },
  { id: 's7', label: 'Ambulance Approaching Signal', detail: 'ETA to signal: 52 seconds', status: 'pending', type: 'info' },
  { id: 's8', label: 'Signal Cleared', detail: 'Road prepared for ambulance', status: 'pending', type: 'info' },
  { id: 's9', label: '⚠ New Congestion Alert', detail: 'Silk Board Junction — Route change suggested', status: 'pending', type: 'warning' },
  { id: 's10', label: 'Route Switched to Route B', detail: 'Saving 4 minutes — ETA: 12 min', status: 'pending', type: 'route' },
  { id: 's11', label: 'Hospital Reached', detail: 'Apollo Hospitals — Emergency team ready', status: 'pending', type: 'info' },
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

const ambulanceInitPos = { x: 165, y: 338 };

const EmergencyNavigation: React.FC = () => {
  const [selectedHospitalId, setSelectedHospitalId] = useState<string>('apollo');
  const [selectedRouteId, setSelectedRouteId] = useState<string>('route-a');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simSteps, setSimSteps] = useState<SimulationStep[]>(buildSimSteps());
  const [simStep, setSimStep] = useState(-1);
  const [showAlert, setShowAlert] = useState(false);

  const [showRoutes, setShowRoutes] = useState(true);
  const [animateRoute, setAnimateRoute] = useState(false);
  const [ambulancePos, setAmbulancePos] = useState(ambulanceInitPos);
  const [eta, setEta] = useState(12);
  const simRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectedHospital = mockHospitals.find(h => h.id === selectedHospitalId) ?? mockHospitals[0];
  const selectedRoute = mockRoutes.find(r => r.id === selectedRouteId) ?? mockRoutes[0];

  const ambulanceState: AmbulanceState = {
    id: 'AMB-102',
    currentLocation: 'Richmond Road',
    patientStatus: 'critical',
    isEmergencyActive: true,
    selectedHospitalId,
    selectedRouteId,
    svgPosition: ambulancePos,
  };

  // ── Simulation runner ──────────────────────────────────
  const advanceStep = useCallback((stepIdx: number, steps: SimulationStep[]) => {
    if (stepIdx >= steps.length) {
      setIsSimulating(false);
      return;
    }

    const updated = steps.map((s, i) => ({
      ...s,
      status: i < stepIdx ? 'completed' as const :
               i === stepIdx ? 'active' as const : 'pending' as const,
    }));
    setSimSteps(updated);
    setSimStep(stepIdx);

    // Handle special steps
    if (stepIdx === 2) {
      setShowRoutes(true);
      setAnimateRoute(true);
      setTimeout(() => setAnimateRoute(false), 2000);
    }
    if (stepIdx === 4) {
      setSelectedRouteId('route-a');
    }
    if (stepIdx === 6) {
      // Ambulance moves forward
      setAmbulancePos({ x: 230, y: 320 });
      setEta(11);
    }
    if (stepIdx === 8) {
      // Show route change modal (pause sim)
      setShowAlert(true);
      return; // don't advance until user responds
    }
    if (stepIdx === 9) {
      setSelectedRouteId('route-b');
      setAnimateRoute(true);
      setTimeout(() => setAnimateRoute(false), 2000);
      setEta(12);
    }
    if (stepIdx === 10) {
      setAmbulancePos({ x: 280, y: 308 });
      setEta(8);
    }

    const delay = stepIdx === 8 ? 0 : (stepIdx < 3 ? 2000 : 2500);
    simRef.current = setTimeout(() => advanceStep(stepIdx + 1, updated), delay);
  }, []);

  const startSimulation = () => {
    const fresh = buildSimSteps();
    setSimSteps(fresh);
    setSimStep(-1);
    setShowAlert(false);
    setAmbulancePos(ambulanceInitPos);
    setEta(12);
    setIsSimulating(true);
    simRef.current = setTimeout(() => advanceStep(0, fresh), 500);
  };

  const stopSimulation = () => {
    if (simRef.current) clearTimeout(simRef.current);
    setIsSimulating(false);
    setSimSteps(buildSimSteps());
    setSimStep(-1);
    setShowAlert(false);
    setAmbulancePos(ambulanceInitPos);
    setEta(12);
  };

  const handleSwitchRoute = () => {
    setShowAlert(false);
    const current = simSteps.map((s, i) => ({
      ...s,
      status: i < 9 ? 'completed' as const :
               i === 9 ? 'active' as const : 'pending' as const,
    }));
    setSimSteps(current);
    setSimStep(9);

    setSelectedRouteId('route-b');
    setAnimateRoute(true);
    setTimeout(() => setAnimateRoute(false), 2000);
    setEta(12);

    simRef.current = setTimeout(() => advanceStep(10, current), 2500);
  };

  const handleKeepRoute = () => {
    setShowAlert(false);
    const current = simSteps.map((s, i) => ({
      ...s,
      status: i < 9 ? 'completed' as const :
               i === 9 ? 'completed' as const : i === 10 ? 'active' as const : 'pending' as const,
    }));
    setSimSteps(current);
    setSimStep(10);
    setEta(16);
    simRef.current = setTimeout(() => {
      setSimSteps(prev => prev.map(s => ({ ...s, status: 'completed' as const })));
      setIsSimulating(false);
    }, 2000);
  };

  useEffect(() => {
    return () => { if (simRef.current) clearTimeout(simRef.current); };
  }, []);

  return (
    <div className="flex h-full overflow-hidden page-enter">
      {/* ── Left column ── */}
      <div className="w-[260px] flex-shrink-0 flex flex-col gap-3 p-3 overflow-y-auto border-r border-surface-border">
        {/* Emergency Card */}
        <EmergencyCard
          ambulance={ambulanceState}
          selectedHospital={selectedHospital}
          eta={eta}
          distance={selectedRoute.distance}
        />

        {/* Demo Control */}
        <div className="apex-card p-3">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={13} className="text-apex-blue-bright" />
            <span className="text-xs font-bold text-white uppercase tracking-wide">Demo Mode</span>
          </div>
          <p className="text-[10px] text-slate-500 mb-3 leading-snug">
            Simulate a complete emergency routing scenario with route re-calculation.
          </p>
          {!isSimulating ? (
            <button
              id="start-demo"
              onClick={startSimulation}
              className="apex-btn-primary w-full justify-center text-xs"
            >
              <Play size={12} />
              START SIMULATION
            </button>
          ) : (
            <button
              id="stop-demo"
              onClick={stopSimulation}
              className="apex-btn-ghost w-full justify-center text-xs border-emergency-red/30 text-emergency-red hover:bg-emergency-red/10"
            >
              <Square size={12} />
              STOP
            </button>
          )}
          {simStep >= 0 && !isSimulating && (
            <button
              onClick={stopSimulation}
              className="apex-btn-ghost w-full justify-center text-xs mt-2"
            >
              <RotateCcw size={12} />
              RESET
            </button>
          )}
        </div>

        {/* Simulation timeline */}
        {simStep >= 0 && (
          <div className="apex-card p-3">
            <p className="section-label mb-3">Simulation Progress</p>
            <SimulationTimeline steps={simSteps} />
          </div>
        )}
      </div>

      {/* ── Center column: Map + Routes ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Map */}
        <div className="flex-1 p-3 pb-0 min-h-0">
          <BangaloreMap
            selectedRoute={selectedRoute}
            allRoutes={mockRoutes}
            hospitals={mockHospitals}
            signals={mockSignals}
            ambulancePos={ambulancePos}
            showAllRoutes={showRoutes}
            animateRoute={animateRoute}
            className="h-full"
          />
        </div>

        {/* Routes row */}
        <div className="p-3 flex gap-3 overflow-x-auto flex-shrink-0">
          {/* Route cards */}
          <div className="flex gap-2 flex-1 min-w-0">
            {mockRoutes.map(route => (
              <div key={route.id} className="w-[195px] flex-shrink-0">
                <RouteCard
                  route={route}
                  isSelected={selectedRouteId === route.id}
                  onSelect={setSelectedRouteId}
                  onNavigate={(id) => { setSelectedRouteId(id); setAnimateRoute(true); setTimeout(() => setAnimateRoute(false), 2000); }}
                />
              </div>
            ))}
          </div>

          {/* Route explanation */}
          <div className="w-[220px] flex-shrink-0">
            <RouteExplanation route={selectedRoute} />
          </div>
        </div>
      </div>

      {/* ── Right column: Hospitals ── */}
      <div className="w-[240px] flex-shrink-0 border-l border-surface-border flex flex-col overflow-hidden">
        <HospitalPanel
          hospitals={mockHospitals}
          selectedId={selectedHospitalId}
          onSelect={setSelectedHospitalId}
        />
      </div>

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
