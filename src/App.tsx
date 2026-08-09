// ============================================================
// App.tsx — Root application with routing
// ============================================================
import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import LandingPage from './pages/LandingPage';
import EmergencyNavigation from './pages/EmergencyNavigation';
import TrafficIntelligence from './pages/TrafficIntelligence';
import SignalCoordination from './pages/SignalCoordination';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

const App: React.FC = () => {
  // Emergency state lifted to App so Header can show indicator
  const [isEmergencyActive] = useState(true);

  return (
    <BrowserRouter>
      <Routes>
        {/* Landing page — no sidebar */}
        <Route path="/" element={<LandingPage />} />

        {/* Main app with sidebar layout */}
        <Route element={<AppLayout isEmergencyActive={isEmergencyActive} />}>
          <Route path="/dashboard" element={<EmergencyNavigation />} />
          <Route path="/traffic" element={<TrafficIntelligence />} />
          <Route path="/signals" element={<SignalCoordination />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/settings" element={<Settings />} />
          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
