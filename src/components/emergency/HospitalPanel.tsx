// ============================================================
// HospitalPanel — Nearby hospitals right panel
// ============================================================
import React from 'react';
import { Clock, Navigation2, Bed, CheckCircle, AlertCircle, MapPin } from 'lucide-react';
import type { Hospital } from '../../types';
import StatusBadge from '../common/StatusBadge';

interface HospitalPanelProps {
  hospitals: Hospital[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const HospitalPanel: React.FC<HospitalPanelProps> = ({ hospitals, selectedId, onSelect }) => {
  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-surface-border flex-shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-apex-blue-bright" />
          <span className="text-xs font-bold text-white uppercase tracking-wide">Nearby Hospitals</span>
        </div>
        <p className="text-[10px] text-slate-500 mt-0.5">{hospitals.length} hospitals found within 10 km</p>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {hospitals.map((hospital, idx) => {
          const isSelected = hospital.id === selectedId;
          return (
            <div
              key={hospital.id}
              className={`rounded-xl border p-3 cursor-pointer transition-all duration-200
                ${isSelected
                  ? 'bg-apex-blue/10 border-apex-blue/40 shadow-blue-glow'
                  : 'bg-navy-800 border-surface-border hover:border-slate-600'
                }`}
              onClick={() => onSelect(hospital.id)}
            >
              {/* Top row */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0 pr-2">
                  <div className="flex items-center gap-1.5">
                    {idx === 0 && (
                      <span className="text-[9px] bg-apex-blue/20 text-apex-blue-bright border border-apex-blue/30 rounded-full px-1.5 py-0.5 font-bold uppercase tracking-wide flex-shrink-0">
                        Nearest
                      </span>
                    )}
                  </div>
                  <p className={`text-sm font-bold mt-0.5 truncate ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                    {hospital.name}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate mt-0.5">
                    <MapPin size={8} className="inline mr-0.5" />
                    {hospital.address}
                  </p>
                </div>
                <StatusBadge status={hospital.trafficStatus} />
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-2 mb-2">
                <div className="flex items-center gap-1.5">
                  <Navigation2 size={11} className="text-slate-500" />
                  <span className="text-xs font-semibold text-white">{hospital.distance} km</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={11} className="text-slate-500" />
                  <span className="text-xs font-semibold text-white">{hospital.eta} min ETA</span>
                </div>
              </div>

              {/* Bed availability */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  <Bed size={10} className="text-slate-500" />
                  <span className="text-[10px] text-slate-400">Beds available</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-14 h-1 bg-navy-900 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${hospital.bedAvailability}%`,
                        backgroundColor: hospital.bedAvailability > 60 ? '#22c55e' : hospital.bedAvailability > 30 ? '#f59e0b' : '#ef4444',
                      }}
                    />
                  </div>
                  <span className="text-[9px] text-slate-500">{hospital.bedAvailability}%</span>
                </div>
              </div>

              {/* Emergency availability */}
              <div className="flex items-center gap-1.5 mb-3">
                {hospital.emergencyAvailable ? (
                  <>
                    <CheckCircle size={11} className="text-traffic-clear" />
                    <span className="text-[10px] text-traffic-clear font-medium">Emergency Dept Available</span>
                  </>
                ) : (
                  <>
                    <AlertCircle size={11} className="text-emergency-red" />
                    <span className="text-[10px] text-emergency-red">Emergency Dept Unavailable</span>
                  </>
                )}
              </div>

              {/* Select button */}
              <button
                id={`select-hospital-${hospital.id}`}
                className={`w-full text-xs py-1.5 rounded-lg font-semibold transition-colors ${
                  isSelected
                    ? 'bg-apex-blue text-white'
                    : 'bg-navy-700 border border-surface-border text-slate-300 hover:bg-navy-600 hover:text-white'
                }`}
                onClick={e => { e.stopPropagation(); onSelect(hospital.id); }}
              >
                {isSelected ? '✓ Selected' : 'SELECT'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HospitalPanel;
