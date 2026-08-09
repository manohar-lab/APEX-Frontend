// ============================================================
// APEX — Service Layer (Mock Implementations)
// Future: Replace mock implementations with real API calls
// Each function signature is the contract for the real API
// ============================================================

import { mockHospitals } from '../data/mockHospitals';
import { mockRoutes } from '../data/mockRoutes';
import type { Hospital, Route } from '../types';

// Simulated network delay (remove in production)
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ──────────────────────────────────────────────────────────
// Hospital Service
// Future: GET /api/hospitals/nearby?lat={lat}&lng={lng}&radius={km}
// ──────────────────────────────────────────────────────────
export const getNearbyHospitals = async (
  _lat: number,
  _lng: number,
  _radiusKm: number = 10
): Promise<Hospital[]> => {
  await delay(300);
  return [...mockHospitals].sort((a, b) => a.distance - b.distance);
};

export const getHospitalById = async (id: string): Promise<Hospital | null> => {
  await delay(100);
  return mockHospitals.find(h => h.id === id) ?? null;
};

// ──────────────────────────────────────────────────────────
// Route Service
// Future: POST /api/routes/calculate { origin, destination, priority }
// ──────────────────────────────────────────────────────────
export const calculateRoutes = async (
  _originLat: number,
  _originLng: number,
  _destinationId: string
): Promise<Route[]> => {
  await delay(800); // simulate Dijkstra computation
  return mockRoutes;
};

export const rerouteAmbulance = async (
  _ambulanceId: string,
  _reason: string
): Promise<Route[]> => {
  await delay(600);
  // Simulate rerouting — return routes with Route B as recommended
  return mockRoutes.map(r => ({
    ...r,
    isRecommended: r.id === 'route-b',
  }));
};

export const getRouteScore = async (routeId: string): Promise<number> => {
  await delay(200);
  const scores: Record<string, number> = {
    'route-a': 92,
    'route-b': 74,
    'route-c': 48,
  };
  return scores[routeId] ?? 50;
};
