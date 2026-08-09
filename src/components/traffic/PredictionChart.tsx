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

  return (
    <div className="bg-white border border-app-border rounded-lg px-3 py-2 shadow-float">
      <p className="text-xs font-semibold text-app-text mb-1">{label}</p>
      <div className="space-y-0.5">
        <p className="text-xs text-app-muted">Congestion: <span className="font-semibold text-app-text">{congestion}%</span></p>
        <p className="text-xs text-app-muted">Delay: <span className="font-semibold text-traffic-moderate">+{delay} min</span></p>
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
          <XAxis dataKey="hour" tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} domain={[0, 100]} />
          <Tooltip content={<CustomTooltip />} />
          {currentLabel && (
            <ReferenceLine x={currentLabel} stroke="#1a73e8" strokeWidth={1.5} strokeDasharray="4 2"
              label={{ value: 'NOW', position: 'top', fill: '#1a73e8', fontSize: 8 }}
            />
          )}
          <Area type="monotone" dataKey="congestion" stroke="#ea4335" strokeWidth={2} fill="url(#congGrad)" name="Congestion" dot={false} activeDot={{ r: 3, fill: '#ea4335', stroke: 'white', strokeWidth: 2 }} />
          <Area type="monotone" dataKey="delay" stroke="#fa7b17" strokeWidth={1.5} fill="url(#delayGrad)" name="Delay (min)" dot={false} activeDot={{ r: 3, fill: '#fa7b17', stroke: 'white', strokeWidth: 2 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PredictionChart;
