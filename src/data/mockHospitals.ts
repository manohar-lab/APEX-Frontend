// ============================================================
// APEX — Mock Hospitals Data
// Replace this with: hospitalService.getNearbyHospitals(lat, lng)
// ============================================================

import type { Hospital } from '../types';

export const mockHospitals: Hospital[] = [
  {
    id: 'apollo',
    name: 'Apollo Hospitals',
    shortName: 'Apollo',
    address: 'Bannerghatta Road, Bengaluru',
    distance: 3.2,
    eta: 8,
    trafficStatus: 'clear',
    emergencyAvailable: true,
    specialties: ['Cardiology', 'Trauma', 'ICU'],
    coordinates: { lat: 12.8929, lng: 77.5948 },
    svgPosition: { x: 680, y: 180 },
    bedAvailability: 78,
  },
  {
    id: 'manipal',
    name: 'Manipal Hospitals',
    shortName: 'Manipal',
    address: '98, HAL Airport Road, Bengaluru',
    distance: 4.1,
    eta: 11,
    trafficStatus: 'moderate',
    emergencyAvailable: true,
    specialties: ['Neurology', 'Orthopaedics', 'Emergency'],
    coordinates: { lat: 12.9635, lng: 77.6408 },
    svgPosition: { x: 760, y: 260 },
    bedAvailability: 62,
  },
  {
    id: 'fortis',
    name: 'Fortis Hospital',
    shortName: 'Fortis',
    address: 'Cunningham Road, Bengaluru',
    distance: 5.3,
    eta: 14,
    trafficStatus: 'heavy',
    emergencyAvailable: true,
    specialties: ['Cardiac', 'Cancer', 'Emergency'],
    coordinates: { lat: 12.9887, lng: 77.5946 },
    svgPosition: { x: 560, y: 110 },
    bedAvailability: 45,
  },
  {
    id: 'narayana',
    name: 'Narayana Health',
    shortName: 'Narayana',
    address: '258/A, Bommasandra, Bengaluru',
    distance: 6.8,
    eta: 18,
    trafficStatus: 'slow',
    emergencyAvailable: true,
    specialties: ['Cardiac Surgery', 'Paediatrics', 'Emergency'],
    coordinates: { lat: 12.8100, lng: 77.6871 },
    svgPosition: { x: 820, y: 380 },
    bedAvailability: 85,
  },
  {
    id: 'cloudnine',
    name: 'Columbia Asia Hospital',
    shortName: 'Columbia',
    address: 'Hebbal, Bengaluru',
    distance: 7.2,
    eta: 20,
    trafficStatus: 'clear',
    emergencyAvailable: false,
    specialties: ['General Medicine', 'Surgery'],
    coordinates: { lat: 13.0358, lng: 77.5970 },
    svgPosition: { x: 560, y: 70 },
    bedAvailability: 91,
  },
];

export const defaultSelectedHospital = mockHospitals[0];
