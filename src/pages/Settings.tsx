// ─────────────────────────────────────────────────────────────
// Settings — Clean form-based settings page
// ─────────────────────────────────────────────────────────────
import React, { useState } from 'react';
import { Settings as SettingsIcon, Save, RotateCcw, Info } from 'lucide-react';

interface ToggleProps { checked: boolean; onChange: (v: boolean) => void; id: string; }
const Toggle: React.FC<ToggleProps> = ({ checked, onChange, id }) => (
  <button
    id={id}
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className={`relative w-10 h-5 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/30 ${checked ? 'bg-primary' : 'bg-gray-200'}`}
  >
    <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-5' : ''}`} />
  </button>
);

interface FieldProps { label: string; sub: string; value: string; onChange: (v: string) => void; }
const Field: React.FC<FieldProps> = ({ label, sub, value, onChange }) => (
  <div className="flex items-center justify-between gap-8 py-3 border-b border-app-border last:border-0">
    <div>
      <p className="text-sm font-medium text-app-text">{label}</p>
      <p className="text-xs text-app-muted mt-0.5">{sub}</p>
    </div>
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      className="w-56 bg-app-bg border border-app-border rounded-lg px-3 py-1.5 text-sm text-app-text font-mono focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
    />
  </div>
);

interface ToggleRowProps { label: string; sub: string; id: string; checked: boolean; onChange: (v: boolean) => void; }
const ToggleRow: React.FC<ToggleRowProps> = ({ label, sub, id, checked, onChange }) => (
  <div className="flex items-center justify-between gap-4 py-3 border-b border-app-border last:border-0">
    <div>
      <p className="text-sm font-medium text-app-text">{label}</p>
      <p className="text-xs text-app-muted mt-0.5">{sub}</p>
    </div>
    <Toggle id={id} checked={checked} onChange={onChange} />
  </div>
);

const Settings: React.FC = () => {
  const [saved, setSaved] = useState(false);
  const [cfg, setCfg] = useState({
    ambulanceId: 'AMB-102',
    operatorName: 'Control Center — Bengaluru',
    radius: '10',
    refresh: '5',
    signalPriority: true,
    mlPrediction: true,
    autoReroute: true,
    soundAlerts: false,
    darkMode: true,
    apiBase: 'https://api.apex-routing.local/v1',
    osrm: 'https://router.project-osrm.org',
    mlApi: 'https://ml.apex-routing.local/predict',
    signalApi: 'https://signals.apex-routing.local/v1',
    mapStyle: 'dark',
  });

  const set = (k: keyof typeof cfg, v: string | boolean) => setCfg(f => ({ ...f, [k]: v }));

  const Card: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white rounded-xl shadow-float overflow-hidden">
      <div className="px-5 py-3 border-b border-app-border">
        <h2 className="text-sm font-semibold text-app-text">{title}</h2>
      </div>
      <div className="px-5">{children}</div>
    </div>
  );

  return (
    <div className="flex-1 bg-app-bg overflow-y-auto page-enter">
      <div className="max-w-2xl mx-auto p-6 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <SettingsIcon size={18} className="text-primary" />
            <h1 className="text-xl font-bold text-app-text">Settings</h1>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setCfg(f => ({ ...f }))} className="btn-ghost text-xs">
              <RotateCcw size={13} />Reset
            </button>
            <button
              id="save-settings"
              onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}
              className={`btn-primary text-xs ${saved ? 'bg-traffic-clear hover:bg-green-600' : ''}`}
            >
              <Save size={13} />
              {saved ? '✓ Saved' : 'Save'}
            </button>
          </div>
        </div>

        {/* General */}
        <Card title="General">
          <Field label="Ambulance ID" sub="Unit identifier" value={cfg.ambulanceId} onChange={v => set('ambulanceId', v)} />
          <Field label="Operator Name" sub="Dispatch center name" value={cfg.operatorName} onChange={v => set('operatorName', v)} />
          <Field label="Search Radius (km)" sub="Max radius for hospital search" value={cfg.radius} onChange={v => set('radius', v)} />
          <Field label="Refresh Interval (s)" sub="Traffic/signal data refresh frequency" value={cfg.refresh} onChange={v => set('refresh', v)} />
        </Card>

        {/* Features */}
        <Card title="Features">
          <ToggleRow id="toggle-signal" label="Signal Priority Coordination" sub="Request emergency signal priority automatically" checked={cfg.signalPriority} onChange={v => set('signalPriority', v)} />
          <ToggleRow id="toggle-ml" label="ML Traffic Prediction" sub="Use ML model to predict junction congestion" checked={cfg.mlPrediction} onChange={v => set('mlPrediction', v)} />
          <ToggleRow id="toggle-reroute" label="Auto Re-route" sub="Suggest alternate routes on congestion detection" checked={cfg.autoReroute} onChange={v => set('autoReroute', v)} />
          <ToggleRow id="toggle-sound" label="Sound Alerts" sub="Audio alerts for emergency events" checked={cfg.soundAlerts} onChange={v => set('soundAlerts', v)} />
        </Card>

        {/* API */}
        <Card title="API Endpoints">
          <div className="flex items-center gap-2 py-2.5 border-b border-app-border">
            <Info size={13} className="text-amber-500 flex-shrink-0" />
            <p className="text-xs text-amber-600">Placeholder endpoints. Connect real backend before production.</p>
          </div>
          <Field label="API Base URL" sub="Main APEX REST API" value={cfg.apiBase} onChange={v => set('apiBase', v)} />
          <Field label="OSRM Route Engine" sub="Dijkstra routing endpoint" value={cfg.osrm} onChange={v => set('osrm', v)} />
          <Field label="ML Prediction API" sub="Traffic prediction service" value={cfg.mlApi} onChange={v => set('mlApi', v)} />
          <Field label="Signal Control API" sub="Signal coordination system" value={cfg.signalApi} onChange={v => set('signalApi', v)} />
        </Card>

        {/* Appearance */}
        <Card title="Appearance">
          <ToggleRow id="toggle-dark" label="Dark Mode" sub="Use dark map interface" checked={cfg.darkMode} onChange={v => set('darkMode', v)} />
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium text-app-text">Map Style</p>
              <p className="text-xs text-app-muted mt-0.5">Visual style for map visualization</p>
            </div>
            <select
              value={cfg.mapStyle}
              onChange={e => set('mapStyle', e.target.value)}
              className="bg-app-bg border border-app-border rounded-lg px-3 py-1.5 text-sm text-app-text focus:outline-none focus:border-primary/50"
            >
              <option value="dark">Dark (Emergency)</option>
              <option value="satellite">Satellite</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>
        </Card>

        {/* System info */}
        <Card title="System Information">
          <div className="grid grid-cols-3 gap-4 py-4">
            {[
              ['Version', '1.0.0-prototype'],
              ['Build', 'APEX-DEMO-2025'],
              ['Environment', 'Prototype'],
              ['Region', 'Bengaluru, KA'],
              ['Data Mode', 'Mock / Simulated'],
              ['Backend', 'Not Connected'],
            ].map(([l, v]) => (
              <div key={l}>
                <p className="text-2xs text-app-muted uppercase tracking-wide">{l}</p>
                <p className="text-xs font-medium text-app-text font-mono mt-0.5">{v}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
