const fs = require('fs');

const inputPath = 'C:/Users/vishn/Downloads/Ambulance_Data-main/Ambulance_Data-main/Hospitals_Data/std_hospitals.json';
const outputPath = 'C:/Users/vishn/APEX-Frontend/src/data/hospitals.json';

try {
  const rawData = fs.readFileSync(inputPath, 'utf8');
  const allHospitals = JSON.parse(rawData);

  // Bangalore Bounding Box
  const minLat = 12.80;
  const maxLat = 13.15;
  const minLon = 77.45;
  const maxLon = 77.75;

  const bangaloreHospitals = allHospitals.filter(h => 
    h.lat >= minLat && h.lat <= maxLat && h.lon >= minLon && h.lon <= maxLon
  );

  // Take top 50 to keep it manageable and performant for the frontend map demo, 
  // ensuring they have a name and are preferably tertiary or have emergency services
  const sorted = bangaloreHospitals
    .filter(h => h.name && h.name.trim() !== '')
    .sort((a, b) => {
        // Prioritize emergency == yes
        if (a.emergency === 'yes' && b.emergency !== 'yes') return -1;
        if (a.emergency !== 'yes' && b.emergency === 'yes') return 1;
        // Then tertiary
        if (a.type === 'tertiary' && b.type !== 'tertiary') return -1;
        if (a.type !== 'tertiary' && b.type === 'tertiary') return 1;
        return 0;
    })
    .slice(0, 50);

  // Map to the internal Hospital type format we use in APEX
  const mapped = sorted.map((h, i) => ({
    id: `hosp-${i}`,
    name: h.name,
    shortName: h.name.replace(/ Hospital.*/i, '').replace(/ Speciality.*/i, '').trim(),
    address: h.addr_street || 'Bangalore',
    specialties: ['Emergency'],
    coordinates: { lat: h.lat, lng: h.lon },
    distance: +(Math.random() * 5 + 1).toFixed(1), // Mock distance for now
    eta: Math.floor(Math.random() * 10 + 5),       // Mock ETA
    trafficStatus: ['clear', 'slow', 'moderate', 'heavy'][Math.floor(Math.random() * 4)],
    bedAvailability: Math.floor(Math.random() * 60 + 20),
    emergencyAvailable: h.emergency === 'yes' || Math.random() > 0.5,
    svgPosition: { x: 0, y: 0 }
  }));

  fs.writeFileSync(outputPath, JSON.stringify(mapped, null, 2));
  console.log(`Successfully extracted ${mapped.length} hospitals and saved to ${outputPath}`);
} catch (error) {
  console.error("Error parsing hospital data:", error);
}
