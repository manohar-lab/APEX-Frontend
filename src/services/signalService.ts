// ============================================================
// APEX — Signal Service (Mock Implementation)
// Future: Replace with actual Traffic Signal API
// ============================================================

import { mockSignals } from '../data/mockSignals';
import type { TrafficSignal, SignalStatus } from '../types';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Future: GET /api/signals/route/{routeId}
export const getSignalStatus = async (_routeId: string): Promise<TrafficSignal[]> => {
  await delay(300);
  return mockSignals;
};

// Future: POST /api/signals/{signalId}/priority { ambulanceId, eta }
export const requestSignalPriority = async (
  signalId: string,
  _ambulanceId: string
): Promise<{ success: boolean; message: string; estimatedClearTime: number }> => {
  await delay(800); // simulate network round-trip to signal controller
  
  const signal = mockSignals.find(s => s.id === signalId);
  if (!signal) {
    return { success: false, message: 'Signal not found', estimatedClearTime: 0 };
  }
  
  return {
    success: true,
    message: `Emergency priority granted for ${signal.name}. Signal will prepare in approximately 30 seconds.`,
    estimatedClearTime: 30,
  };
};

// Future: GET /api/signals/{signalId}/status
export const getSignalCurrentStatus = async (signalId: string): Promise<SignalStatus> => {
  await delay(150);
  const signal = mockSignals.find(s => s.id === signalId);
  return signal?.emergencyStatus ?? 'blocked';
};
