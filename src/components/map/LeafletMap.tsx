import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Hospital } from '../../types';

// Helper to fit bounds to markers/routes
const FitBounds = ({ ambulancePos, hospitalPos, routeCoords }: any) => {
  const map = useMap();
  useEffect(() => {
    if (!ambulancePos) return;
    const bounds = L.latLngBounds([ambulancePos]);
    if (hospitalPos) bounds.extend(hospitalPos);
    if (routeCoords && routeCoords.length > 0) {
      routeCoords.forEach((coord: any) => bounds.extend(coord));
    }
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 16 });
  }, [map, ambulancePos, hospitalPos, routeCoords]);
  return null;
};

// Custom icons using standard Leaflet divIcon
const ambulanceIcon = L.divIcon({
  className: 'custom-leaflet-icon',
  html: `
    <div class="ambulance-marker" style="transform: translate(-12px, -9px);">
      <div class="w-6 h-4 bg-emergency rounded flex items-center justify-center shadow-lg relative">
        <div class="absolute inset-0 bg-white opacity-20 rounded animate-ping-slow"></div>
        <div class="w-3 h-1 bg-white rounded-sm absolute"></div>
        <div class="w-1 h-3 bg-white rounded-sm absolute"></div>
      </div>
      <div class="text-[9px] font-bold text-emergency text-center mt-1 bg-white/80 rounded px-1 w-max -ml-2 shadow-sm">AMB-102</div>
    </div>
  `,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

const hospitalIcon = (isSelected: boolean, isBest: boolean) => L.divIcon({
  className: 'custom-leaflet-icon',
  html: `
    <div class="cursor-pointer" style="transform: translate(-11px, -11px);">
      <div class="w-5 h-5 rounded flex items-center justify-center shadow-md border ${isSelected ? 'border-white z-50 shadow-popup' : 'border-white/40'} ${isBest ? 'bg-primary' : 'bg-app-muted'}" style="position: relative;">
        ${isSelected ? '<div class="absolute inset-0 rounded bg-primary opacity-30 animate-ping-slow z-[-1]" style="transform: scale(2);"></div>' : ''}
        <div class="w-2.5 h-0.5 bg-white rounded-sm absolute"></div>
        <div class="w-0.5 h-2.5 bg-white rounded-sm absolute"></div>
      </div>
    </div>
  `,
  iconSize: [22, 22],
  iconAnchor: [11, 11],
});

interface LeafletMapProps {
  ambulancePos: { lat: number; lng: number };
  hospitals: Hospital[];
  selectedHospitalId?: string | null;
  onHospitalClick?: (id: string) => void;
  osrmRouteCoords: [number, number][]; // Array of [lat, lng]
  className?: string;
  theme?: 'dark' | 'light';
}

const LeafletMap: React.FC<LeafletMapProps> = ({
  ambulancePos,
  hospitals,
  selectedHospitalId,
  onHospitalClick,
  osrmRouteCoords,
  className = '',
  theme = 'light' // Can be used to switch tile layers later
}) => {
  const selectedHospital = hospitals.find(h => h.id === selectedHospitalId);
  const hospitalPos = selectedHospital ? [selectedHospital.coordinates.lat, selectedHospital.coordinates.lng] : null;

  // Use CartoDB Positron for a clean, Google Maps-like light theme (or Dark Matter for dark)
  const tileUrl = theme === 'dark' 
    ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

  return (
    <div className={`map-container ${className} relative z-0`}>
      <MapContainer 
        center={[ambulancePos.lat, ambulancePos.lng]} 
        zoom={13} 
        style={{ height: '100%', width: '100%', zIndex: 1 }}
        zoomControl={false}
      >
        <TileLayer
          url={tileUrl}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        <FitBounds 
          ambulancePos={[ambulancePos.lat, ambulancePos.lng]} 
          hospitalPos={hospitalPos} 
          routeCoords={osrmRouteCoords} 
        />

        {/* Hospitals */}
        {hospitals.map((h, i) => (
          <Marker
            key={h.id}
            position={[h.coordinates.lat, h.coordinates.lng]}
            icon={hospitalIcon(h.id === selectedHospitalId, i === 0)}
            eventHandlers={{
              click: () => onHospitalClick && onHospitalClick(h.id)
            }}
          />
        ))}

        {/* Ambulance */}
        <Marker 
          position={[ambulancePos.lat, ambulancePos.lng]} 
          icon={ambulanceIcon} 
          zIndexOffset={1000}
        />

        {/* OSRM Route Line */}
        {osrmRouteCoords.length > 0 && (
          <>
            {/* White outline for visibility */}
            <Polyline 
              positions={osrmRouteCoords} 
              pathOptions={{ color: 'white', weight: 8, opacity: 0.8, lineCap: 'round', lineJoin: 'round' }} 
            />
            {/* Main route color */}
            <Polyline 
              positions={osrmRouteCoords} 
              pathOptions={{ color: '#1a73e8', weight: 5, opacity: 1, lineCap: 'round', lineJoin: 'round' }} 
            />
          </>
        )}
      </MapContainer>

      {/* ── DEMO watermark ── */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none opacity-50">
        <p className="text-2xs font-bold text-app-muted tracking-[0.2em]">APEX DEMO — OSRM LIVE ROUTING</p>
      </div>
    </div>
  );
};

export default LeafletMap;
