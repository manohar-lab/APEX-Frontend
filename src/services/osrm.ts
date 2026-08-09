import polyline from '@mapbox/polyline';

const OSRM_BASE_URL = 'http://router.project-osrm.org/route/v1/driving';

export interface OSRMRouteResult {
  coordinates: [number, number][]; // [lat, lng]
  distance: number; // meters
  duration: number; // seconds
}

/**
 * Fetches a driving route from OSRM between two coordinates.
 * Coordinates should be {lat, lng} objects.
 */
export async function fetchOSRMRoute(
  start: { lat: number; lng: number },
  end: { lat: number; lng: number }
): Promise<OSRMRouteResult | null> {
  try {
    // OSRM expects coordinates in lng,lat format
    const url = `${OSRM_BASE_URL}/${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=polyline`;
    
    const response = await fetch(url);
    if (!response.ok) {
      console.error(`OSRM request failed: ${response.status} ${response.statusText}`);
      return null;
    }
    
    const data = await response.json();
    if (data.code !== 'Ok' || !data.routes || data.routes.length === 0) {
      console.error('OSRM returned no routes', data);
      return null;
    }

    const route = data.routes[0];
    
    // Decode the polyline string returned by OSRM
    const decoded = polyline.decode(route.geometry);
    
    // OSRM returns coordinates as [lat, lng], which matches Leaflet's expectation
    return {
      coordinates: decoded,
      distance: route.distance,
      duration: route.duration,
    };
  } catch (error) {
    console.error('Error fetching OSRM route:', error);
    return null;
  }
}
