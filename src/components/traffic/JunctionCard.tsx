// ============================================================
// JunctionCard — Detailed junction information panel
// ============================================================
import React from 'react';
import { MapPin, Brain, Clock, Activity, TrendingUp } from 'lucide-react';
import type { Junction } from '../../types';
import StatusBadge from '../common/StatusBadge';
import PredictionChart from './PredictionChart';

interface JunctionCardProps {
  junction: Junction;
  onClose?: () => void;
}

const JunctionCard: React.FC<JunctionCardProps> = ({ junction }) => {
  const confidenceColor =
    junction.predictionConfidence > 85 ? 'text-traffic-clear' :
    junction.predictionConfidence > 70 ? 'text-traffic-slow' :
    'text-emergency-red';

  return (
    <div className="apex-card overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-surface-border flex-shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-1.5 mb-1">
              <MapPin size={11} className="text-apex-blue-bright" />
              <span className="section-label">Junction Details</span>
            </div>
            <h3 className="text-sm font-bold text-white">{junction.name}</h3>
            <p className="text-[10px] text-slate-500 mt-0.5 font-mono">
              {junction.lat.toFixed(4)}°N, {junction.lng.toFixed(4)}°E
            </p>
          </div>
          <StatusBadge status={junction.currentStatus} size="md" />
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 overflow-y-auto space-y-4">
        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-navy-900 rounded-lg p-3 border border-surface-border">
            <div className="flex items-center gap-1.5 mb-1">
              <Activity size={10} className="text-slate-500" />
              <span className="section-label">Predicted</span>
            </div>
            <StatusBadge status={junction.predictedCongestion} />
          </div>
          <div className="bg-navy-900 rounded-lg p-3 border border-surface-border">
            <div className="flex items-center gap-1.5 mb-1">
              <Clock size={10} className="text-slate-500" />
              <span className="section-label">Expected Delay</span>
            </div>
            <span className={`text-sm font-bold ${junction.expectedDelay > 5 ? 'text-emergency-red' : 'text-traffic-slow'}`}>
              +{junction.expectedDelay} min
            </span>
          </div>
          <div className="bg-navy-900 rounded-lg p-3 border border-surface-border">
            <div className="flex items-center gap-1.5 mb-1">
              <Brain size={10} className="text-slate-500" />
              <span className="section-label">ML Confidence</span>
            </div>
            <span className={`text-sm font-bold ${confidenceColor}`}>
              {junction.predictionConfidence}%
            </span>
          </div>
          <div className="bg-navy-900 rounded-lg p-3 border border-surface-border">
            <div className="flex items-center gap-1.5 mb-1">
              <TrendingUp size={10} className="text-slate-500" />
              <span className="section-label">Prediction Window</span>
            </div>
            <span className="text-[10px] font-medium text-white leading-snug">
              {junction.predictionWindow}
            </span>
          </div>
        </div>

        {/* Chart */}
        <PredictionChart data={junction.hourlyPredictions} />

        {/* Peak warning */}
        {junction.predictionConfidence > 85 && junction.expectedDelay > 5 && (
          <div className="bg-emergency-red/5 border border-emergency-red/20 rounded-lg p-3">
            <p className="text-[10px] text-emergency-red font-bold uppercase tracking-wide mb-1">Peak Congestion Warning</p>
            <p className="text-[11px] text-slate-400 leading-snug">
              High-confidence prediction indicates this junction will experience critical congestion during {junction.predictionWindow}. APEX routing avoids this area for emergency vehicles.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default JunctionCard;
