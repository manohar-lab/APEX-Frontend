// ============================================================
// EmergencyCard — Primary emergency status panel
// ============================================================
import React from 'react';
import {
  AlertCircle, MapPin, Hospital, Clock, Navigation2, Activity
} from 'lucide-react';
import type { AmbulanceState, Hospital as HospitalType } from '../../types';

interface EmergencyCardProps {
  ambulance: AmbulanceState;
  selectedHospital: HospitalType | null;
  eta: number;
  distance: number;
}

const EmergencyCard: React.FC<EmergencyCardProps> = ({
  ambulance,
  selectedHospital,
  eta,
  distance,
}) => {
  return (
    <div className="apex-card border-emergency-red/30 overflow-hidden">
      {/* Alert strip */}
      <div className="bg-emergency-red/10 border-b border-emergency-red/20 px-4 py-2 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-emergency-red animate-pulse" />
        <span className="text-xs font-bold text-emergency-red uppercase tracking-wider">
          Emergency Active
        </span>
        <div className="flex-1" />
        <span className="text-[10px] text-slate-500">Mode: Priority 1</span>
      </div>

      <div className="p-4 space-y-3">
        {/* Ambulance */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-emergency-red/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Activity size={15} className="text-emergency-red" />
          </div>
          <div>
            <p className="section-label">Ambulance</p>
            <p className="text-base font-bold text-white mt-0.5">{ambulance.id}</p>
          </div>
        </div>

        {/* Patient Status */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-red-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <AlertCircle size={15} className="text-red-400" />
          </div>
          <div>
            <p className="section-label">Patient Status</p>
            <span className="inline-flex items-center gap-1.5 mt-0.5 text-xs font-bold text-emergency-red-bright uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emergency-red animate-pulse" />
              Critical — Emergency
            </span>
          </div>
        </div>

        {/* Current location */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <MapPin size={15} className="text-blue-400" />
          </div>
          <div>
            <p className="section-label">Current Location</p>
            <p className="text-sm font-semibold text-white mt-0.5">{ambulance.currentLocation}</p>
          </div>
        </div>

        {/* Destination */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-600/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Hospital size={15} className="text-blue-300" />
          </div>
          <div>
            <p className="section-label">Destination</p>
            <p className="text-sm font-semibold text-white mt-0.5">
              {selectedHospital ? selectedHospital.name : 'Not selected'}
            </p>
            {selectedHospital && (
              <p className="text-[11px] text-slate-500 mt-0.5">{selectedHospital.address}</p>
            )}
          </div>
        </div>

        {/* ETA + Distance */}
        <div className="grid grid-cols-2 gap-3 mt-1">
          <div className="bg-navy-900 rounded-lg p-3 border border-surface-border">
            <div className="flex items-center gap-1.5 mb-1">
              <Clock size={11} className="text-slate-500" />
              <span className="section-label">ETA</span>
            </div>
            <div className="flex items-end gap-1">
              <span className="text-2xl font-black text-white tabular-nums">{eta}</span>
              <span className="text-sm text-slate-400 mb-0.5">min</span>
            </div>
          </div>
          <div className="bg-navy-900 rounded-lg p-3 border border-surface-border">
            <div className="flex items-center gap-1.5 mb-1">
              <Navigation2 size={11} className="text-slate-500" />
              <span className="section-label">Distance</span>
            </div>
            <div className="flex items-end gap-1">
              <span className="text-2xl font-black text-white tabular-nums">{distance}</span>
              <span className="text-sm text-slate-400 mb-0.5">km</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyCard;
