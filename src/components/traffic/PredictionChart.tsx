import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ResponsiveContainer
} from 'recharts';
import type { HourlyPrediction } from '../../types';

interface PredictionChartProps {
  data: HourlyPrediction[];
  currentHour?: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  const congestion = (payload[0]?.value as number) ?? 0;
  const delay = (payload[1]?.value as number) ?? 0;
  const level =
    congestion > 80 ? { label: 'Critical', color: '#ef4444' } :
    congestion > 60 ? { label: 'Heavy', color: '#f97316' } :
    congestion > 40 ? { label: 'Moderate', color: '#f59e0b' } :
    { label: 'Light', color: '#22c55e' };

  return (
    <div className="bg-navy-800 border border-surface-border rounded-lg px-3 py-2.5 shadow-elevated">
      <p className="text-xs font-bold text-white mb-1">{label}</p>
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: level.color }} />
          <span className="text-[11px] text-slate-300">Congestion: <span className="text-white font-semibold">{congestion}%</span></span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-slate-500" />
          <span className="text-[11px] text-slate-300">Delay: <span className="text-amber-400 font-semibold">+{delay} min</span></span>
        </div>
        <div className="text-[10px] font-semibold mt-1" style={{ color: level.color }}>
          {level.label}
        </div>
      </div>
    </div>
  );
};

const PredictionChart: React.FC<PredictionChartProps> = ({ data, currentHour = 5 }) => {
  const currentLabel = data[currentHour]?.hour;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[10px] text-slate-500 uppercase tracking-wide font-bold">
          Predicted Congestion by Hour
        </p>
        <span className="demo-badge">Demo ML Output</span>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="congGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="delayGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,110,0.4)" />
          <XAxis
            dataKey="hour"
            tick={{ fill: '#475569', fontSize: 9, fontFamily: 'Inter' }}
            tickLine={false}
            axisLine={{ stroke: 'rgba(30,58,110,0.5)' }}
          />
          <YAxis
            tick={{ fill: '#475569', fontSize: 9, fontFamily: 'Inter' }}
            tickLine={false}
            axisLine={false}
            domain={[0, 100]}
          />
          <Tooltip content={<CustomTooltip />} />
          {currentLabel && (
            <ReferenceLine
              x={currentLabel}
              stroke="#3b82f6"
              strokeWidth={1.5}
              strokeDasharray="4 2"
              label={{ value: 'NOW', position: 'top', fill: '#3b82f6', fontSize: 8, fontFamily: 'Inter' }}
            />
          )}
          <Area
            type="monotone"
            dataKey="congestion"
            stroke="#ef4444"
            strokeWidth={2}
            fill="url(#congGrad)"
            name="Congestion"
            dot={false}
            activeDot={{ r: 4, fill: '#ef4444', stroke: '#0f1f3d', strokeWidth: 2 }}
          />
          <Area
            type="monotone"
            dataKey="delay"
            stroke="#f59e0b"
            strokeWidth={1.5}
            fill="url(#delayGrad)"
            name="Delay (min)"
            dot={false}
            activeDot={{ r: 3, fill: '#f59e0b', stroke: '#0f1f3d', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PredictionChart;
