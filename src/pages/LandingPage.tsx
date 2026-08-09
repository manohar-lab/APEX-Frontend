// ─────────────────────────────────────────────────────────────
// LandingPage — Clean, minimal APEX welcome screen
// ─────────────────────────────────────────────────────────────
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigation2, Brain, Radio, ArrowRight, Shield, Zap } from 'lucide-react';

const features = [
  { icon: <Navigation2 size={16} />, title: 'Intelligent Routing', desc: 'Dijkstra-based path selection with real-time traffic weighting', color: '#1a73e8' },
  { icon: <Brain size={16} />, title: 'ML Prediction', desc: 'Historical junction data powers >90% confidence forecasting', color: '#8b5cf6' },
  { icon: <Radio size={16} />, title: 'Signal Coordination', desc: 'Pre-clears traffic signals along emergency corridors', color: '#34a853' },
];

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [leaving, setLeaving] = useState(false);

  const enter = () => {
    setLeaving(true);
    setTimeout(() => navigate('/dashboard'), 400);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center bg-app-bg transition-opacity duration-400 ${leaving ? 'opacity-0' : 'opacity-100'}`}
    >
      {/* Subtle top bar */}
      <div className="fixed top-0 left-0 right-0 h-12 bg-white border-b border-app-border flex items-center px-6 gap-2.5">
        <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
          <Zap size={15} className="text-white" />
        </div>
        <span className="font-bold text-app-text tracking-tight">APEX</span>
        <span className="text-xs text-app-muted ml-1">Emergency Routing System</span>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-traffic-clear animate-pulse-dot" />
          <span className="text-xs text-traffic-clear font-medium">System Online</span>
          <span className="ml-2 demo-badge">Demo Mode</span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-8 text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-float-lg">
            <Zap size={28} className="text-white" />
          </div>
          <div className="text-left">
            <h1 className="text-4xl font-black text-app-text tracking-tight">APEX</h1>
            <p className="text-xs text-app-muted tracking-widest uppercase">Emergency Routing System</p>
          </div>
        </div>

        {/* Tagline */}
        <h2 className="text-xl font-bold text-app-text mb-3">
          AI-Powered Emergency Ambulance Routing
        </h2>
        <p className="text-sm text-app-muted mb-8 leading-relaxed max-w-md mx-auto">
          Intelligent routing, predictive traffic, and real-time signal coordination — helping ambulances reach hospitals faster.
        </p>

        {/* Feature cards */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white rounded-xl p-4 shadow-float text-left">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3" style={{ backgroundColor: `${f.color}18`, color: f.color }}>
                {f.icon}
              </div>
              <h3 className="text-sm font-semibold text-app-text mb-1">{f.title}</h3>
              <p className="text-xs text-app-muted leading-snug">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <button
          id="enter-emergency-control"
          onClick={enter}
          className="btn-primary mx-auto px-6 py-3 text-sm font-semibold group"
        >
          <Shield size={16} />
          Enter Emergency Control Center
          <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Metadata */}
        <div className="mt-8 flex items-center justify-center gap-6 text-app-muted">
          {['Emergency Grade', 'Prototype v1.0', 'Bangalore Region'].map(l => (
            <span key={l} className="text-xs">{l}</span>
          ))}
        </div>

        <p className="mt-4 text-xs text-app-muted/60 max-w-sm mx-auto">
          Frontend prototype only. All data is simulated. No real APIs or emergency systems connected.
        </p>
      </div>
    </div>
  );
};

export default LandingPage;
