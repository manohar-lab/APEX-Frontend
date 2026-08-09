// ============================================================
// Analytics — Dashboard with KPIs and charts
// ============================================================
import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, PieChart, Pie, Cell
} from 'recharts';
import { BarChart3, Info } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import {
  mockKPIMetrics,
  mockTravelTimeData,
  mockCongestionData,
  mockRouteOptimizationData,
  mockSignalCoordinationData,
  mockEmergencyTripsData,
} from '../data/mockAnalytics';

const chartTooltipStyle = {
  backgroundColor: '#0f1f3d',
  border: '1px solid #1e3a6e',
  borderRadius: '8px',
  color: '#f1f5f9',
  fontSize: '11px',
  fontFamily: 'Inter, sans-serif',
};

const PIE_COLORS = ['#3b82f6', '#f97316', '#ef4444'];

const Analytics: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto p-4 space-y-5 page-enter">
      {/* Header */}
      <div className="flex items-center justify-between flex-shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 size={16} className="text-apex-blue-bright" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wide">Analytics Dashboard</h2>
            <span className="demo-badge">Demo Data</span>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            All statistics are simulated for prototype demonstration. Not real production data.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-navy-800 border border-surface-border rounded-lg px-3 py-1.5">
          <Info size={12} className="text-amber-400" />
          <span className="text-[10px] text-amber-400 font-medium">Mock / Demo Data Only</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {mockKPIMetrics.map(metric => (
          <KPICard key={metric.id} metric={metric} />
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-2 gap-4">
        {/* Travel Time Comparison */}
        <div className="apex-card p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-bold text-white">Average Travel Time</p>
              <p className="text-[10px] text-slate-500">APEX-optimized vs unoptimized (minutes)</p>
            </div>
            <span className="demo-badge">This Week</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={mockTravelTimeData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="apexGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="baseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,110,0.4)" />
              <XAxis dataKey="label" tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={{ stroke: 'rgba(30,58,110,0.5)' }} />
              <YAxis tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Legend wrapperStyle={{ fontSize: '10px', color: '#64748b' }} />
              <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} fill="url(#apexGrad)" name="APEX Route" dot={false} />
              <Area type="monotone" dataKey="secondary" stroke="#ef4444" strokeWidth={1.5} fill="url(#baseGrad)" name="Without APEX" dot={false} strokeDasharray="4 3" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Congestion avoided */}
        <div className="apex-card p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-bold text-white">Congestion Events Avoided</p>
              <p className="text-[10px] text-slate-500">Per day (this week)</p>
            </div>
            <span className="demo-badge">7-day</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={mockCongestionData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,110,0.4)" />
              <XAxis dataKey="label" tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={{ stroke: 'rgba(30,58,110,0.5)' }} />
              <YAxis tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="value" name="Events Avoided" radius={[3, 3, 0, 0]}>
                {mockCongestionData.map((_, i) => (
                  <Cell key={i} fill={i === mockCongestionData.length - 2 ? '#ef4444' : '#3b82f6'} opacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-3 gap-4">
        {/* Route optimization */}
        <div className="apex-card p-4 col-span-2">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-bold text-white">Route Optimization Rate</p>
              <p className="text-[10px] text-slate-500">Successful optimizations vs total requests (%)</p>
            </div>
            <span className="demo-badge">8 Months</span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={mockRouteOptimizationData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="optGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,110,0.4)" />
              <XAxis dataKey="label" tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={{ stroke: 'rgba(30,58,110,0.5)' }} />
              <YAxis tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={false} domain={[50, 100]} />
              <Tooltip contentStyle={chartTooltipStyle} formatter={(v: unknown) => [`${v}%`, 'Optimization Rate']} />
              <Area type="monotone" dataKey="value" stroke="#22c55e" strokeWidth={2.5} fill="url(#optGrad)" name="Optimization Rate" dot={{ r: 3, fill: '#22c55e', stroke: '#0f1f3d', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Route distribution pie */}
        <div className="apex-card p-4">
          <div className="mb-4">
            <p className="text-xs font-bold text-white">Route Distribution</p>
            <p className="text-[10px] text-slate-500">By route type selected</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={[
                  { name: 'Route A (Optimal)', value: 68 },
                  { name: 'Route B (Alt)', value: 22 },
                  { name: 'Route C', value: 10 },
                ]}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={65}
                paddingAngle={3}
                dataKey="value"
              >
                {PIE_COLORS.map((color, i) => (
                  <Cell key={i} fill={color} opacity={0.85} />
                ))}
              </Pie>
              <Tooltip contentStyle={chartTooltipStyle} formatter={(v: unknown) => [`${v}%`]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-1">
            {[
              { label: 'Optimal (A)', pct: 68, color: '#3b82f6' },
              { label: 'Alternate (B)', pct: 22, color: '#f97316' },
              { label: 'Route C', pct: 10, color: '#ef4444' },
            ].map(({ label, pct, color }) => (
              <div key={label} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-[10px] text-slate-400">{label}</span>
                </div>
                <span className="text-[10px] font-semibold text-white">{pct}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts row 3 */}
      <div className="grid grid-cols-2 gap-4">
        {/* Signal coordination by hour */}
        <div className="apex-card p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-bold text-white">Signal Priorities — Today</p>
              <p className="text-[10px] text-slate-500">Emergency signal coordinations by hour</p>
            </div>
            <span className="demo-badge">Today</span>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={mockSignalCoordinationData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,110,0.4)" />
              <XAxis dataKey="label" tick={{ fill: '#475569', fontSize: 8 }} tickLine={false} axisLine={{ stroke: 'rgba(30,58,110,0.5)' }} />
              <YAxis tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar dataKey="value" fill="#f59e0b" opacity={0.85} radius={[2, 2, 0, 0]} name="Priorities" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Emergency trips trend */}
        <div className="apex-card p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-bold text-white">Emergency Routes Served</p>
              <p className="text-[10px] text-slate-500">Monthly trend (this year)</p>
            </div>
            <span className="demo-badge">2025</span>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <LineChart data={mockEmergencyTripsData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(30,58,110,0.4)" />
              <XAxis dataKey="label" tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={{ stroke: 'rgba(30,58,110,0.5)' }} />
              <YAxis tick={{ fill: '#475569', fontSize: 9 }} tickLine={false} axisLine={false} domain={[80, 140]} />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2.5} dot={{ r: 3, fill: '#8b5cf6', stroke: '#0f1f3d', strokeWidth: 2 }} name="Routes" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Footer disclaimer */}
      <div className="flex items-center justify-center gap-2 py-3 bg-amber-500/5 border border-amber-500/15 rounded-xl">
        <Info size={12} className="text-amber-400" />
        <p className="text-[10px] text-amber-400/80">
          All analytics data shown here is simulated for prototype demonstration. Connect real backend APIs to display live statistics.
        </p>
      </div>
    </div>
  );
};

export default Analytics;
