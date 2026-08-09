// ============================================================
// Settings — System configuration page
// ============================================================
import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, RotateCcw, Wifi, Brain, Shield, Info } from 'lucide-react';

interface ToggleProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  id: string;
}
const Toggle: React.FC<ToggleProps> = ({ checked, onChange, id }) => (
  <button
    id={id}
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className={`relative w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none ${checked ? 'bg-apex-blue' : 'bg-navy-700 border border-surface-border'}`}
  >
    <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-0'}`} />
  </button>
);

const Settings: React.FC = () => {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    ambulanceId: 'AMB-102',
    operatorName: 'Control Center — Bengaluru',
    defaultRadius: '10',
    signalPriority: true,
    mlPrediction: true,
    autoReroute: true,
    soundAlerts: false,
    darkMode: true,
    apiBaseUrl: 'https://api.apex-routing.local/v1',
    osrmUrl: 'https://router.project-osrm.org',
    mlApiUrl: 'https://ml.apex-routing.local/predict',
    signalApiUrl: 'https://signals.apex-routing.local/v1',
    mapStyle: 'dark',
    refreshInterval: '5',
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const section = (title: string, icon: React.ReactNode, children: React.ReactNode) => (
    <div className="apex-card overflow-hidden">
      <div className="px-5 py-3 border-b border-surface-border flex items-center gap-2">
        <span className="text-slate-400">{icon}</span>
        <span className="text-xs font-bold text-white uppercase tracking-wide">{title}</span>
      </div>
      <div className="p-5 space-y-4">{children}</div>
    </div>
  );

  const field = (label: string, sub: string, value: string, key: keyof typeof form) => (
    <div className="flex items-start justify-between gap-6">
      <div className="flex-1">
        <label className="text-sm font-medium text-white">{label}</label>
        <p className="text-[11px] text-slate-500 mt-0.5">{sub}</p>
      </div>
      <input
        className="w-52 bg-navy-900 border border-surface-border rounded-lg px-3 py-1.5 text-sm text-white font-mono focus:outline-none focus:border-apex-blue/50 transition-colors"
        value={value}
        onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
      />
    </div>
  );

  const toggle = (label: string, sub: string, key: keyof typeof form) => (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-white">{label}</p>
        <p className="text-[11px] text-slate-500 mt-0.5">{sub}</p>
      </div>
      <Toggle
        id={`toggle-${key}`}
        checked={form[key] as boolean}
        onChange={v => setForm(f => ({ ...f, [key]: v }))}
      />
    </div>
  );

  return (
    <div className="h-full overflow-y-auto p-4 page-enter">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="flex items-center gap-2">
            <SettingsIcon size={16} className="text-apex-blue-bright" />
            <h2 className="text-sm font-bold text-white uppercase tracking-wide">System Settings</h2>
          </div>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Configure APEX system parameters. API fields will connect to real backends in production.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setForm(f => ({ ...f }))}
            className="apex-btn-ghost text-xs"
          >
            <RotateCcw size={13} />
            Reset
          </button>
          <button
            id="save-settings"
            onClick={handleSave}
            className={`apex-btn-primary text-xs ${saved ? 'bg-traffic-clear hover:bg-traffic-clear' : ''}`}
          >
            <Save size={13} />
            {saved ? '✓ Saved' : 'Save Settings'}
          </button>
        </div>
      </div>

      <div className="space-y-4 max-w-3xl">
        {/* General */}
        {section('General', <Shield size={14} />, (
          <>
            {field('Ambulance ID', 'Unique identifier for this ambulance unit', form.ambulanceId, 'ambulanceId')}
            {field('Operator Name', 'Name of the controlling dispatch center', form.operatorName, 'operatorName')}
            {field('Search Radius (km)', 'Maximum radius to search for nearby hospitals', form.defaultRadius, 'defaultRadius')}
            {field('Data Refresh Interval (s)', 'How often to refresh traffic and signal data', form.refreshInterval, 'refreshInterval')}
          </>
        ))}

        {/* Features */}
        {section('Features', <Brain size={14} />, (
          <>
            {toggle('Signal Priority Coordination', 'Automatically request emergency signal priority when approaching junctions', 'signalPriority')}
            {toggle('ML Traffic Prediction', 'Use machine learning model to predict congestion on route segments', 'mlPrediction')}
            {toggle('Auto Re-route', 'Automatically suggest alternative routes when congestion is detected', 'autoReroute')}
            {toggle('Sound Alerts', 'Play audio alerts for emergency events and route changes', 'soundAlerts')}
          </>
        ))}

        {/* API Configuration */}
        {section('API Configuration', <Wifi size={14} />, (
          <>
            <div className="flex items-center gap-2 mb-3 bg-amber-500/5 border border-amber-500/20 rounded-lg px-3 py-2">
              <Info size={12} className="text-amber-400 flex-shrink-0" />
              <p className="text-[10px] text-amber-400/80">
                These API endpoints are placeholders. Connect real backend URLs before production deployment.
              </p>
            </div>
            {field('API Base URL', 'Main APEX backend REST API base URL', form.apiBaseUrl, 'apiBaseUrl')}
            {field('OSRM Route Engine', 'Open Source Routing Machine (Dijkstra routing) endpoint', form.osrmUrl, 'osrmUrl')}
            {field('ML Prediction API', 'Machine learning traffic prediction service endpoint', form.mlApiUrl, 'mlApiUrl')}
            {field('Signal Control API', 'Traffic signal coordination system API endpoint', form.signalApiUrl, 'signalApiUrl')}
          </>
        ))}

        {/* Appearance */}
        {section('Appearance', <SettingsIcon size={14} />, (
          <>
            {toggle('Dark Mode', 'Use dark professional interface (recommended for emergency use)', 'darkMode')}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">Map Style</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Visual style for the map visualization</p>
              </div>
              <select
                className="bg-navy-900 border border-surface-border rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-apex-blue/50"
                value={form.mapStyle}
                onChange={e => setForm(f => ({ ...f, mapStyle: e.target.value }))}
              >
                <option value="dark">Dark (Emergency)</option>
                <option value="satellite">Satellite</option>
                <option value="hybrid">Hybrid</option>
              </select>
            </div>
          </>
        ))}

        {/* System info */}
        <div className="apex-card p-5">
          <p className="section-label mb-3">System Information</p>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: 'Version', value: '1.0.0-prototype' },
              { label: 'Build', value: 'APEX-DEMO-2025' },
              { label: 'Environment', value: 'Prototype' },
              { label: 'Region', value: 'Bengaluru, Karnataka' },
              { label: 'Data Mode', value: 'Mock / Simulated' },
              { label: 'Backend', value: 'Not Connected' },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="section-label">{label}</p>
                <p className="text-xs text-white font-mono mt-0.5">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
