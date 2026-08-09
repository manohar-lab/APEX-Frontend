// ============================================================
// LandingPage — APEX Welcome screen
// ============================================================
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Navigation2, Brain, Radio, ArrowRight, Shield, Activity } from 'lucide-react';

const features = [
  {
    icon: <Navigation2 size={18} />,
    title: 'Intelligent Route Optimization',
    description: 'Dijkstra-based routing with real-time traffic weighting selects the fastest emergency path',
    color: '#3b82f6',
  },
  {
    icon: <Brain size={18} />,
    title: 'ML Traffic Prediction',
    description: 'Historical junction data powers congestion forecasting with >90% confidence',
    color: '#8b5cf6',
  },
  {
    icon: <Radio size={18} />,
    title: 'Signal Coordination',
    description: 'Pre-clears traffic signals along the emergency corridor before the ambulance arrives',
    color: '#22c55e',
  },
];

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [entering, setEntering] = useState(false);

  const handleEnter = () => {
    setEntering(true);
    setTimeout(() => navigate('/dashboard'), 600);
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(37,99,235,0.08) 0%, rgba(6,13,26,1) 70%)',
        backgroundColor: '#060d1a',
      }}
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(37, 99, 235, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(37, 99, 235, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #3b82f6, transparent 70%)' }}
      />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ef4444, transparent 70%)' }}
      />

      <div className={`relative z-10 flex flex-col items-center max-w-3xl mx-auto px-8 text-center transition-all duration-500 ${entering ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
        {/* Logo */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 bg-apex-blue rounded-2xl flex items-center justify-center shadow-blue-glow">
            <Zap size={32} className="text-white" />
          </div>
          <div className="text-left">
            <h1 className="text-5xl font-black text-white tracking-wide leading-none">APEX</h1>
            <p className="text-sm text-slate-500 tracking-[0.15em] uppercase mt-1">
              Emergency Routing System
            </p>
          </div>
        </div>

        {/* Status indicator */}
        <div className="flex items-center gap-2 bg-navy-800 border border-surface-border rounded-full px-4 py-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-traffic-clear animate-pulse" />
          <span className="text-xs font-semibold text-traffic-clear uppercase tracking-wider">System Online</span>
          <span className="text-slate-600 mx-1">·</span>
          <span className="text-xs text-slate-400">All Systems Operational</span>
          <span className="text-slate-600 mx-1">·</span>
          <span className="text-xs text-amber-400 font-medium">Demo Mode</span>
        </div>

        {/* Tagline */}
        <h2 className="text-2xl font-bold text-white mb-4 leading-snug">
          AI-Powered Emergency Ambulance Routing
        </h2>
        <p className="text-slate-400 text-base mb-2 leading-relaxed max-w-xl">
          Intelligent routing. Predictive traffic. Coordinated signals.
        </p>
        <p className="text-slate-500 text-sm mb-10 leading-relaxed max-w-lg">
          APEX helps ambulances reach hospitals faster by combining route optimization, machine-learning traffic prediction, and real-time signal coordination.
        </p>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 mb-10 w-full">
          {features.map((f, idx) => (
            <div key={idx} className="apex-card p-4 text-left hover:border-slate-600 transition-colors">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center mb-3"
                style={{ backgroundColor: `${f.color}18`, color: f.color }}
              >
                {f.icon}
              </div>
              <h3 className="text-sm font-bold text-white mb-1.5 leading-tight">{f.title}</h3>
              <p className="text-[11px] text-slate-500 leading-snug">{f.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          id="enter-emergency-control"
          onClick={handleEnter}
          className="group flex items-center gap-3 bg-apex-blue hover:bg-apex-blue-bright text-white font-bold px-8 py-4 rounded-xl text-base tracking-wide transition-all duration-200 shadow-blue-glow hover:shadow-lg hover:-translate-y-0.5"
        >
          <Shield size={20} />
          ENTER EMERGENCY CONTROL CENTER
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
        </button>

        {/* Compliance */}
        <div className="mt-8 flex items-center gap-6">
          {[
            { icon: <Activity size={12} />, label: 'Emergency Grade' },
            { icon: <Shield size={12} />, label: 'Prototype v1.0' },
            { icon: <Brain size={12} />, label: 'ML Integrated' },
          ].map(({ icon, label }) => (
            <div key={label} className="flex items-center gap-1.5 text-slate-600">
              {icon}
              <span className="text-[10px] uppercase tracking-wide">{label}</span>
            </div>
          ))}
        </div>

        {/* Demo disclaimer */}
        <p className="mt-6 text-[10px] text-slate-700 max-w-md leading-relaxed">
          This is a frontend prototype for demonstration and client feedback purposes.
          All data is simulated. No real APIs, databases, or emergency systems are connected.
        </p>
      </div>
    </div>
  );
};

export default LandingPage;
