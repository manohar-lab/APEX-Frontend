// ============================================================
// APEX — Type Definitions
// All TypeScript interfaces used across the application
// ============================================================

export type TrafficStatus = 'clear' | 'slow' | 'moderate' | 'heavy' | 'critical';
export type SignalStatus = 'green' | 'yellow' | 'red' | 'ready' | 'preparing' | 'blocked' | 'cleared';
export type EmergencyLevel = 'critical' | 'high' | 'moderate' | 'low';
export type PredictionConfidence = 'high' | 'medium' | 'low';

// ──────────────────────────────────────────────────────────
// Hospital
// ──────────────────────────────────────────────────────────
export interface Hospital {
  id: string;
  name: string;
  shortName: string;
  address: string;
  distance: number;          // km
  eta: number;               // minutes
  trafficStatus: TrafficStatus;
  emergencyAvailable: boolean;
  specialties: string[];
  coordinates: { lat: number; lng: number };
  svgPosition: { x: number; y: number };  // for SVG map
  bedAvailability: number;   // percentage
}

// ──────────────────────────────────────────────────────────
// Route
// ──────────────────────────────────────────────────────────
export interface RouteSegment {
  name: string;
  length: number;            // km
  trafficStatus: TrafficStatus;
}

export interface Route {
  id: string;
  label: string;             // 'Route A' | 'Route B' | 'Route C'
  distance: number;          // km
  eta: number;               // minutes
  trafficStatus: TrafficStatus;
  predictedDelay: number;    // minutes
  signalsCoordinated: number;
  isRecommended: boolean;
  segments: RouteSegment[];
  svgPath: string;           // SVG path data for the map
  color: string;             // hex color for rendering
  reasoning: string[];       // why this route was chosen
}

// ──────────────────────────────────────────────────────────
// Junction / Traffic
// ──────────────────────────────────────────────────────────
export interface HourlyPrediction {
  hour: string;
  congestion: number;        // 0–100
  delay: number;             // minutes
}

export interface Junction {
  id: string;
  name: string;
  lat: number;
  lng: number;
  currentStatus: TrafficStatus;
  predictedCongestion: TrafficStatus;
  expectedDelay: number;     // minutes
  predictionConfidence: number; // 0–100
  predictionWindow: string;
  hourlyPredictions: HourlyPrediction[];
  svgPosition: { x: number; y: number };
}

// ──────────────────────────────────────────────────────────
// Traffic Signal
// ──────────────────────────────────────────────────────────
export interface TrafficSignal {
  id: string;
  name: string;
  distance: number;          // metres from ambulance
  estimatedArrival: number;  // seconds
  currentSignal: 'red' | 'green' | 'yellow';
  emergencyStatus: SignalStatus;
  timelineSteps: SignalTimelineStep[];
  svgPosition: { x: number; y: number };
}

export interface SignalTimelineStep {
  id: string;
  label: string;
  completed: boolean;
  active: boolean;
}

// ──────────────────────────────────────────────────────────
// Notification
// ──────────────────────────────────────────────────────────
export type NotificationType = 'emergency' | 'congestion' | 'signal' | 'route' | 'hospital' | 'system';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  icon: string;
}

// ──────────────────────────────────────────────────────────
// Analytics
// ──────────────────────────────────────────────────────────
export interface KPIMetric {
  id: string;
  label: string;
  value: string;
  unit?: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue: string;
  icon: string;
  color: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  secondary?: number;
}

// ──────────────────────────────────────────────────────────
// Emergency Session
// ──────────────────────────────────────────────────────────
export interface AmbulanceState {
  id: string;
  currentLocation: string;
  patientStatus: EmergencyLevel;
  isEmergencyActive: boolean;
  selectedHospitalId: string | null;
  selectedRouteId: string | null;
  svgPosition: { x: number; y: number };
}

// ──────────────────────────────────────────────────────────
// Simulation
// ──────────────────────────────────────────────────────────
export interface SimulationStep {
  id: string;
  label: string;
  detail?: string;
  status: 'pending' | 'active' | 'completed';
  type: 'info' | 'warning' | 'success' | 'route';
}

export interface RouteAlert {
  junction: string;
  predictedDelay: number;
  currentRoute: string;
  recommendedRoute: string;
  currentEta: number;
  alternativeEta: number;
  timeSaved: number;
}

// ──────────────────────────────────────────────────────────
// Navigation
// ──────────────────────────────────────────────────────────
export interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: string;
}
