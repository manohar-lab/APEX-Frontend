// ─────────────────────────────────────────────────────────────
// Analytics — Clean white dashboard with charts
// ─────────────────────────────────────────────────────────────
import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, PieChart, Pie, Cell
} from 'recharts';
import { BarChart3 } from 'lucide-react';
import KPICard from '../components/common/KPICard';
import {
  mockKPIMetrics, mockTravelTimeData, mockCongestionData,
  mockRouteOptimizationData, mockSignalCoordinationData,
  mockEmergencyTripsData,
} from '../data/mockAnalytics';

const tt: React.CSSProperties = {
  backgroundColor: 'white',
  border: '1px solid #e2e8f0',
  borderRadius: '8px',
  color: '#0f172a',
  fontSize: '11px',
  fontFamily: 'Inter, sans-serif',
  boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
};

const PIE_COLORS = ['#1a73e8', '#fa7b17', '#ea4335'];

const Analytics: React.FC = () => (
  <div className="flex-1 bg-app-bg overflow-y-auto page-enter">
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart3 size={18} className="text-primary" />
          <h1 className="text-xl font-bold text-app-text">Analytics</h1>
        </div>
        <span className="demo-badge">Demo Data Only</span>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4">
        {mockKPIMetrics.map(m => <KPICard key={m.id} metric={m} />)}
      </div>

      {/* Row 1 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-float">
          <p className="text-md font-semibold text-app-text mb-0.5">Average Travel Time</p>
          <p className="text-xs text-app-muted mb-4">APEX vs unoptimized (minutes)</p>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={mockTravelTimeData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1a73e8" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#1a73e8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="a2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ea4335" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#ea4335" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tt} />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Area type="monotone" dataKey="value" stroke="#1a73e8" strokeWidth={2} fill="url(#a1)" name="APEX" dot={false} />
              <Area type="monotone" dataKey="secondary" stroke="#ea4335" strokeWidth={1.5} fill="url(#a2)" name="Without APEX" dot={false} strokeDasharray="4 3" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-float">
          <p className="text-md font-semibold text-app-text mb-0.5">Congestion Events Avoided</p>
          <p className="text-xs text-app-muted mb-4">Per day (this week)</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={mockCongestionData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tt} />
              <Bar dataKey="value" name="Events Avoided" radius={[3, 3, 0, 0]}>
                {mockCongestionData.map((_, i) => (
                  <Cell key={i} fill={i === mockCongestionData.length - 2 ? '#ea4335' : '#1a73e8'} opacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-float col-span-2">
          <p className="text-md font-semibold text-app-text mb-0.5">Route Optimization Rate</p>
          <p className="text-xs text-app-muted mb-4">% successful optimizations</p>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={mockRouteOptimizationData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="og" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34a853" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#34a853" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} domain={[50, 100]} />
              <Tooltip contentStyle={tt} formatter={(v: unknown) => [`${v}%`, 'Rate']} />
              <Area type="monotone" dataKey="value" stroke="#34a853" strokeWidth={2} fill="url(#og)" name="Rate" dot={{ r: 3, fill: '#34a853' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-float">
          <p className="text-md font-semibold text-app-text mb-0.5">Route Distribution</p>
          <p className="text-xs text-app-muted mb-2">By route selected</p>
          <ResponsiveContainer width="100%" height={130}>
            <PieChart>
              <Pie data={[{ name: 'Route A', value: 68 }, { name: 'Route B', value: 22 }, { name: 'Route C', value: 10 }]}
                cx="50%" cy="50%" innerRadius={35} outerRadius={55} paddingAngle={3} dataKey="value">
                {PIE_COLORS.map((c, i) => <Cell key={i} fill={c} opacity={0.9} />)}
              </Pie>
              <Tooltip contentStyle={tt} formatter={(v: unknown) => [`${v}%`]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1 mt-1">
            {[['Route A', 68, '#1a73e8'], ['Route B', 22, '#fa7b17'], ['Route C', 10, '#ea4335']].map(([l, p, c]) => (
              <div key={String(l)} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: String(c) }} />
                  <span className="text-xs text-app-muted">{String(l)}</span>
                </div>
                <span className="text-xs font-semibold text-app-text">{String(p)}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-float">
          <p className="text-md font-semibold text-app-text mb-0.5">Signal Priorities — Today</p>
          <p className="text-xs text-app-muted mb-4">By hour</p>
          <ResponsiveContainer width="100%" height={140}>
            <BarChart data={mockSignalCoordinationData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 8 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tt} />
              <Bar dataKey="value" fill="#fbbc04" opacity={0.85} radius={[2, 2, 0, 0]} name="Priorities" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-float">
          <p className="text-md font-semibold text-app-text mb-0.5">Emergency Routes Served</p>
          <p className="text-xs text-app-muted mb-4">Monthly (this year)</p>
          <ResponsiveContainer width="100%" height={140}>
            <LineChart data={mockEmergencyTripsData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="label" tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 9 }} tickLine={false} axisLine={false} domain={[80, 140]} />
              <Tooltip contentStyle={tt} />
              <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2.5} dot={{ r: 3, fill: '#8b5cf6' }} name="Routes" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-xs text-amber-700 text-center">
        All analytics data is simulated. Connect real backend APIs to display live statistics.
      </div>
    </div>
  </div>
);

export default Analytics;
