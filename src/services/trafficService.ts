// ============================================================
// APEX — Traffic Service (Mock Implementation)
// Future: Replace with ML prediction API calls
// ============================================================

import { mockJunctions } from '../data/mockJunctions';
import type { Junction, HourlyPrediction } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ──────────────────────────────────────────────────────────
// Future: GET /api/traffic/junctions?bounds={bbox}
// ──────────────────────────────────────────────────────────
export const getAllJunctions = async (): Promise<Junction[]> => {
  await delay(400);
  return mockJunctions;
};

// Future: GET /api/traffic/junction/{id}/prediction?datetime={iso}
export const getJunctionPrediction = async (junctionId: string): Promise<Junction | null> => {
  await delay(300);
  return mockJunctions.find(j => j.id === junctionId) ?? null;
};

// Future: GET /api/traffic/prediction/hourly?junctionId={id}&date={date}
export const getHourlyPrediction = async (junctionId: string): Promise<HourlyPrediction[]> => {
  await delay(200);
  const junction = mockJunctions.find(j => j.id === junctionId);
  return junction?.hourlyPredictions ?? [];
};

// Future: POST /api/traffic/prediction/route { routeSegments, datetime }
export const getTrafficPrediction = async (routeId: string): Promise<{
  overallStatus: string;
  predictedDelay: number;
  confidence: number;
  hotspots: string[];
}> => {
  await delay(500);
  const predictions: Record<string, { overallStatus: string; predictedDelay: number; confidence: number; hotspots: string[] }> = {
    'route-a': { overallStatus: 'clear', predictedDelay: 1, confidence: 91, hotspots: [] },
    'route-b': { overallStatus: 'moderate', predictedDelay: 3, confidence: 84, hotspots: ['Hosur Road'] },
    'route-c': { overallStatus: 'heavy', predictedDelay: 8, confidence: 93, hotspots: ['Silk Board Junction', 'BTM Layout'] },
  };
  return predictions[routeId] ?? predictions['route-a'];
};
