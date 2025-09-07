import L from 'leaflet';
// You can use actual image assets if you have them in src/assets/icons/
// import houseIcon from '../assets/icons/house.png';
// import waterIcon from '../assets/icons/water.png';
// import electricityIcon from '../assets/icons/electricity.png';

// Fallback to default Leaflet icons, but handle the broken image issue
// This is a common fix for react-leaflet + Webpack issues with default markers
//delete L.Icon.Default.prototype._get  _iconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});


// Example of custom icon (you'd repeat this for different types)
const createCustomIcon = (iconUrl, iconSize = [32, 32], iconAnchor = [16, 32], popupAnchor = [0, -32]) => {
  return new L.Icon({
    iconUrl,
    iconSize,
    iconAnchor,
    popupAnchor,
  });
};

// You can create specific icons for different property types or utility types
export const houseMarkerIcon = createCustomIcon(
  'https://cdn-icons-png.flaticon.com/512/25/25694.png', // Placeholder house icon from Flaticon (find better ones for production)
  [38, 38], // size of the icon
  [19, 38], // point of the icon which will correspond to marker's location
  [0, -38] // point from which the popup should open relative to the iconAnchor
);

export const waterUtilityIcon = createCustomIcon(
    'https://cdn-icons-png.flaticon.com/512/1000/1000676.png', // Water drop icon
    [32, 32],
    [16, 32],
    [0, -32]
);

export const electricityUtilityIcon = createCustomIcon(
    'https://cdn-icons-png.flaticon.com/512/827/827725.png', // Electricity bolt icon
    [32, 32],
    [16, 32],
    [0, -32]
);

// Add more icons as needed for different types of properties/utilities
// e.g., 'commercialPropertyIcon', 'vacantPropertyIcon', 'securityCameraIcon', etc.