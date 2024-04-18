export default function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) {
  const R = 6371; // Radius of the earth in kilometers
  const dLat = deg2rad(lat2 - lat1); // Convert degrees to radians
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c; // Distance in kilometers
  return distance.toFixed(2) + ' km';
}

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

// Example coordinates (latitude and longitude) for two points
// const lat1 = 52.520008; // Latitude of Point 1
// const lon1 = 13.404954; // Longitude of Point 1
// const lat2 = 51.507351; // Latitude of Point 2
// const lon2 = -0.127758; // Longitude of Point 2

// Calculate the distance between the two points
// const distance = calculateDistance(lat1, lon1, lat2, lon2);
// console.log('Distance:', distance.toFixed(2), 'km');
