import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15;

// Socket.IO server URL (your backend URL)
const SOCKET_SERVER_URL = process.env.NODE_ENV === 'production'
  ? window.location.origin
  : 'http://localhost:5000';

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control (existing)
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedUtilityType, setSelectedUtilityType] = useState('all');

  // NEW: Advanced Property Filters
  const [propertyStatusFilter, setPropertyStatusFilter] = useState('all'); // vacant, occupied, under_renovation
  const [minRentalPrice, setMinRentalPrice] = useState('');
  const [maxRentalPrice, setMaxRentalPrice] = useState('');
  const [minBedrooms, setMinBedrooms] = useState('');
  const [maxBedrooms, setMaxBedrooms] = useState('');

  // NEW: Advanced Utility Filter
  const [utilityStatusFilter, setUtilityStatusFilter] = useState('all'); // operational, under_maintenance, faulty

  // NEW: Sorting
  const [sortBy, setSortBy] = useState('createdAt'); // Default sort
  const [sortOrder, setSortOrder] = useState('desc'); // Default order

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  // States for Directions/Routing
  const [showDirectionsForm, setShowDirectionsForm] = useState(false);
  const [directionsOrigin, setDirectionsOrigin] = useState('');
  const [directionsDestination, setDirectionsDestination] = useState('');
  const [directionsTravelMode, setDirectionsTravelMode] = useState('driving');
  const [directionsResult, setDirectionsResult] = useState(null); // Stores the route data from API
  const [directionsError, setDirectionsError] = useState('');
  const [directionsLoading, setDirectionsLoading] = useState(false);

  // States for Navigation
  const [showNavigationForm, setShowNavigationForm] = useState(false);
  const [navigationDestination, setNavigationDestination] = useState('');
  const [navigationTravelMode, setNavigationTravelMode] = useState('driving');
  const [navigationResult, setNavigationResult] = useState(null);
  const [navigationError, setNavigationError] = useState('');
  const [navigationLoading, setNavigationLoading] = useState(false);

  // State for Search Along Route
  const [showSearchAlongRouteForm, setShowSearchAlongRouteForm] = useState(false);
  const [searchAlongRouteQuery, setSearchAlongRouteQuery] = useState('');
  const [searchAlongRouteResults, setSearchAlongRouteResults] = useState(null); // Stores places found along route
  const [searchAlongRouteError, setSearchAlongRouteError] = useState('');
  const [searchAlongRouteLoading, setSearchAlongRouteLoading] = useState(false);

  // State for Analyze Route
  const [showAnalyzeRouteForm, setShowAnalyzeRouteForm] = useState(false);
  const [analyzeRouteResult, setAnalyzeRouteResult] = useState(null);
  const [analyzeRouteError, setAnalyzeRouteError] = useState('');
  const [analyzeRouteLoading, setAnalyzeRouteLoading] = useState(false);

  // State for Report on Navigation
  const [showReportOnNavigationForm, setShowReportOnNavigationForm] = useState(false);
  const [reportOnNavigationData, setReportOnNavigationData] = useState({
    eventType: '',
    description: '',
    latitude: '',
    longitude: '',
  });
  const [reportOnNavigationResult, setReportOnNavigationResult] = useState(null); // Success/confirmation message
  const [reportOnNavigationError, setReportOnNavigationError] = useState('');
  const [reportOnNavigationLoading, setReportOnNavigationLoading] = useState(false);

  // State for Update Navigation
  const [showUpdateNavigationForm, setShowUpdateNavigationForm] = useState(false);
  const [updateNavigationData, setUpdateNavigationData] = useState({
    trafficConditions: '',
    roadClosures: '', // Storing as string for simplicity, would be array of objects in full implementation
    events: '', // Storing as string for simplicity, would be array of objects in full implementation
    latitude: '',
    longitude: '',
  });
  const [updateNavigationResult, setUpdateNavigationResult] = useState(null);
  const [updateNavigationError, setUpdateNavigationError] = useState('');
  const [updateNavigationLoading, setUpdateNavigationLoading] = useState(false);

  // State for Stop Navigation
  const [showStopNavigationButton, setShowStopNavigationButton] = useState(false); // Controls visibility of the button
  const [stopNavigationResult, setStopNavigationResult] = useState(null);
  const [stopNavigationError, setStopNavigationError] = useState('');
  const [stopNavigationLoading, setStopNavigationLoading] = useState(false);


  const [currentRouteId, setCurrentRouteId] = useState(null); // Stores the routeId from last directions/navigation


  const mapRef = useRef();

  // Fetch initial map data and apply filters/sorting
  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      // Build query parameters for properties
      const propertyQueryParams = new URLSearchParams();
      if (searchQuery) propertyQueryParams.append('search', searchQuery);
      if (selectedPropertyType !== 'all') propertyQueryParams.append('type', selectedPropertyType);
      if (propertyStatusFilter !== 'all') propertyQueryParams.append('status', propertyStatusFilter);
      if (minRentalPrice) propertyQueryParams.append('minRentalPrice', minRentalPrice);
      if (maxRentalPrice) propertyQueryParams.append('maxRentalPrice', maxRentalPrice);
      if (minBedrooms) propertyQueryParams.append('minBedrooms', minBedrooms);
      if (maxBedrooms) propertyQueryParams.append('maxBedrooms', maxBedrooms);
      if (sortBy) propertyQueryParams.append('sortBy', sortBy);
      if (sortOrder) propertyQueryParams.append('sortOrder', sortOrder);


      const propertiesRes = await api.get(`/properties/public?${propertyQueryParams.toString()}`);
      setProperties(propertiesRes.data);

      // Build query parameters for utilities
      const utilityQueryParams = new URLSearchParams();
      if (searchQuery) utilityQueryParams.append('search', searchQuery);
      if (selectedUtilityType !== 'all') utilityQueryParams.append('type', selectedUtilityType);
      if (utilityStatusFilter !== 'all') utilityQueryParams.append('status', utilityStatusFilter);
      if (sortBy) utilityQueryParams.append('sortBy', sortBy);
      if (sortOrder) utilityQueryParams.append('sortOrder', sortOrder);

      const utilityRes = await api.get(`/api/utilities/public?${utilityQueryParams.toString()}`);
      setUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [
    searchQuery,
    selectedPropertyType,
    propertyStatusFilter,
    minRentalPrice,
    maxRentalPrice,
    minBedrooms,
    maxBedrooms,
    selectedUtilityType,
    utilityStatusFilter,
    sortBy,
    sortOrder
  ]);

  useEffect(() => {
    fetchMapData();

    // Setup WebSocket connection
    const socket = io(SOCKET_SERVER_URL);

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('utilityStatusUpdate', (updatedUtility) => {
      console.log('Received real-time utility update:', updatedUtility);
      setUtilityPoints(prevUtilityPoints =>
        prevUtilityPoints.map(point =>
          point._id === updatedUtility._id ? { ...point, status: updatedUtility.status } : point
        )
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.disconnect();
    };
  }, [fetchMapData]); // Re-run fetchMapData when filter/sort dependencies change


  // Derived state for filtered items (no longer directly filters in frontend, but reflects backend results)
  // This memo just ensures we use the properties/utilities arrays from state.
  const filteredMapItems = useMemo(() => {
    // The actual filtering is now primarily handled by the backend's fetchMapData
    // based on the query parameters.
    return { properties: properties, utilities: utilityPoints };
  }, [properties, utilityPoints]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setReportOnNavigationData(prev => ({ // Set location for report if map is clicked
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setUpdateNavigationData(prev => ({ // Set location for update if map is clicked
        ...prev,
        latitude: latlng.lat,
        longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleReportFormChange = (e) => {
    const { name, value } = e.target;
    setReportOnNavigationData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUpdateFormChange = (e) => {
    const { name, value } = e.target;
    setUpdateNavigationData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      setReportOnNavigationData(prev => ({ // Set location for report if address is geocoded
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      setUpdateNavigationData(prev => ({ // Set location for update if address is geocoded
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
      setReportOnNavigationData(prev => ({ ...prev, latitude: '', longitude: '' })); // Clear report location too
      setUpdateNavigationData(prev => ({ ...prev, latitude: '', longitude: '' })); // Clear update location too
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: addFormData.status,
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData(); // Re-fetch data with new filters
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type)); // Still based on *all* fetched properties to show all options
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type)); // Still based on *all* fetched utilities
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  // Handle Directions Submission
  const handleGetDirections = async (e) => {
    e.preventDefault();
    setDirectionsLoading(true);
    setDirectionsError('');
    setDirectionsResult(null);
    setNavigationResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error


    if (!directionsDestination) {
      setDirectionsError('Destination is required for directions.');
      setDirectionsLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/directions', {
        origin: directionsOrigin || 'MY_LOCATION',
        destination: directionsDestination,
        travelMode: directionsTravelMode,
      }, config);

      setDirectionsResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
        setShowStopNavigationButton(true); // Show stop button when a route is active
      } else {
        setCurrentRouteId(null);
        setShowStopNavigationButton(false);
      }

    } catch (err) {
      console.error('Error getting directions:', err.response?.data?.message || err.message);
      setDirectionsError(err.response?.data?.message || err.message || 'Failed to get directions. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
      setShowStopNavigationButton(false);
    } finally {
      setDirectionsLoading(false);
    }
  };

  // Handle Navigation Submission
  const handleStartNavigation = async (e) => {
    e.preventDefault();
    setNavigationLoading(true);
    setNavigationError('');
    setNavigationResult(null);
    setDirectionsResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!navigationDestination) {
      setNavigationError('Destination is required to start navigation.');
      setNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/navigate', {
        destination: navigationDestination,
        travelMode: navigationTravelMode,
      }, config);

      setNavigationResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
        setShowStopNavigationButton(true); // Show stop button when a route is active
      } else {
        setCurrentRouteId(null);
        setShowStopNavigationButton(false);
      }

      if (response.data.mapUrl) {
        window.open(response.data.mapUrl, '_blank');
      } else if (response.data.routes && response.data.routes.length > 0 && response.data.routes[0].url) {
         window.open(response.data.routes[0].url, '_blank');
      } else {
          setNavigationError('Navigation started, but no map URL provided. Check Google Maps directly.');
      }

    } catch (err) {
      console.error('Error starting navigation:', err.response?.data?.message || err.message);
      setNavigationError(err.response?.data?.message || err.message || 'Failed to start navigation. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
      setShowStopNavigationButton(false);
    } finally {
      setNavigationLoading(false);
    }
  };

  // Handle Search Along Route Submission
  const handleSearchAlongRoute = async (e) => {
    e.preventDefault();
    setSearchAlongRouteLoading(true);
    setSearchAlongRouteError('');
    setSearchAlongRouteResults(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!searchAlongRouteQuery) {
      setSearchAlongRouteError('Search query is required.');
      setSearchAlongRouteLoading(false);
      return;
    }
    if (!currentRouteId) {
      setSearchAlongRouteError('No active route found. Please get directions or start navigation first.');
      setSearchAlongRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/search-along-route', {
        query: searchAlongRouteQuery,
        routeId: currentRouteId,
      }, config);

      setSearchAlongRouteResults(response.data);

    } catch (err) {
      console.error('Error searching along route:', err.response?.data?.message || err.message);
      setSearchAlongRouteError(err.response?.data?.message || err.message || 'Failed to search along route. Ensure a route is active.');
    } finally {
      setSearchAlongRouteLoading(false);
    }
  };

  // Handle Analyze Route Submission
  const handleAnalyzeRoute = async () => {
    setAnalyzeRouteLoading(true);
    setAnalyzeRouteError('');
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!currentRouteId) {
      setAnalyzeRouteError('No active route found to analyze. Please get directions or start navigation first.');
      setAnalyzeRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/analyze-route', {
        routeId: currentRouteId,
      }, config);

      setAnalyzeRouteResult(response.data);

    } catch (err) {
      console.error('Error analyzing route:', err.response?.data?.message || err.message);
      setAnalyzeRouteError(err.response?.data?.message || err.message || 'Failed to analyze route. Ensure a route is active.');
    } finally {
      setAnalyzeRouteLoading(false);
    }
  };

  // Handle Report on Navigation Submission
  const handleReportOnNavigation = async (e) => {
    e.preventDefault();
    setReportOnNavigationLoading(true);
    setReportOnNavigationError('');
    setReportOnNavigationResult(null);
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!currentRouteId) {
      setReportOnNavigationError('No active route found to report on. Please get directions or start navigation first.');
      setReportOnNavigationLoading(false);
      return;
    }
    if (!reportOnNavigationData.eventType || !reportOnNavigationData.description) {
      setReportOnNavigationError('Event Type and Description are required.');
      setReportOnNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const payload = {
        routeId: currentRouteId,
        event_type: reportOnNavigationData.eventType,
        description: reportOnNavigationData.description,
      };

      // Only add location if both latitude and longitude are provided
      if (reportOnNavigationData.latitude && reportOnNavigationData.longitude) {
        payload.latitude = parseFloat(reportOnNavigationData.latitude);
        payload.longitude = parseFloat(reportOnNavigationData.longitude);
      }

      const response = await api.post('/api/map/report-on-navigation', payload, config);

      setReportOnNavigationResult(response.data);
      // Optionally clear form after successful report
      setReportOnNavigationData({ eventType: '', description: '', latitude: '', longitude: '' });

    } catch (err) {
      console.error('Error reporting on navigation:', err.response?.data?.message || err.message);
      setReportOnNavigationError(err.response?.data?.message || err.message || 'Failed to report incident. Please try again.');
    } finally {
      setReportOnNavigationLoading(false);
    }
  };

  // Handle Update Navigation Submission
  const handleUpdateNavigation = async (e) => {
    e.preventDefault();
    setUpdateNavigationLoading(true);
    setUpdateNavigationError('');
    setUpdateNavigationResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!currentRouteId) {
      setUpdateNavigationError('No active route found to update. Please get directions or start navigation first.');
      setUpdateNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const payload = {
        routeId: currentRouteId,
      };

      if (updateNavigationData.trafficConditions) {
        payload.traffic_conditions = updateNavigationData.trafficConditions;
      }
      // For road_closures and events, assuming comma-separated string for simplicity
      // In a real app, you'd likely use a more structured input (e.g., array of objects)
      if (updateNavigationData.roadClosures) {
        payload.road_closures = updateNavigationData.roadClosures.split(',').map(item => item.trim());
      }
      if (updateNavigationData.events) {
        payload.events = updateNavigationData.events.split(',').map(item => item.trim());
      }
      // Only add location if both latitude and longitude are provided
      if (updateNavigationData.latitude && updateNavigationData.longitude) {
        payload.current_location = {
          latitude: parseFloat(updateNavigationData.latitude),
          longitude: parseFloat(updateNavigationData.longitude),
        };
      }

      const response = await api.post('/api/map/update-navigation', payload, config);

      setUpdateNavigationResult(response.data);
      // Optionally clear form after successful update, or keep data to show what was sent
      // setUpdateNavigationData({ trafficConditions: '', roadClosures: '', events: '', latitude: '', longitude: '' });

    } catch (err) {
      console.error('Error updating navigation:', err.response?.data?.message || err.message);
      setUpdateNavigationError(err.response?.data?.message || err.message || 'Failed to update navigation. Please try again.');
    } finally {
      setUpdateNavigationLoading(false);
    }
  };

  // Handle Stop Navigation
  const handleStopNavigation = async () => {
    setStopNavigationLoading(true);
    setStopNavigationError('');
    setStopNavigationResult(null);
    setDirectionsResult(null); // Clear directions/navigation results on stop
    setNavigationResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setUpdateNavigationResult(null);

    if (!currentRouteId) {
      setStopNavigationError('No active navigation to stop.');
      setStopNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/stop-navigation', {}, config); // No body needed for stop_navigation

      setStopNavigationResult(response.data);
      setCurrentRouteId(null); // Clear the route ID as navigation has stopped
      setShowStopNavigationButton(false); // Hide the stop button
    } catch (err) {
      console.error('Error stopping navigation:', err.response?.data?.message || err.message);
      setStopNavigationError(err.response?.data?.message || err.message || 'Failed to stop navigation. Please try again.');
    } finally {
      setStopNavigationLoading(false);
    }
  };


  // Function to render the route on the map using GeoJSON (if available from API)
  const renderRouteOnMap = useMemo(() => {
    if (!directionsResult || !directionsResult.routes || directionsResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Route Summary</h3>
        {directionsResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Distance:</strong> {route.distance}</p>
            <p><strong>Duration:</strong> {route.duration}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Google Maps</a></p>
          </div>
        ))}
      </div>
    );
  }, [directionsResult]);

  // Render navigation result summary (optional, as navigation typically redirects)
  const renderNavigationSummary = useMemo(() => {
    if (!navigationResult || !navigationResult.routes || navigationResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Navigation Started!</h3>
        {navigationResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Destination:</strong> {route.endAddress}</p>
            <p><strong>Estimated Duration:</strong> {route.duration}</p>
            <p><strong>Estimated Distance:</strong> {route.distance}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p className="mt-2 text-green-600 font-medium">Redirecting to Google Maps...</p>
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Click here if not redirected</a></p>
          </div>
        ))}
      </div>
    );
  }, [navigationResult]);

  // Render search along route results
  const renderSearchAlongRouteResults = useMemo(() => {
    if (!searchAlongRouteResults || !searchAlongRouteResults.places || searchAlongRouteResults.places.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-xs">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Places Along Route ({searchAlongRouteResults.query})</h3>
        {searchAlongRouteResults.places.map((place, index) => (
          <div key={place.id || index} className="text-sm text-text-secondary mb-3 border-b pb-2 last:border-b-0 last:pb-0">
            <p className="font-medium text-text-DEFAULT">{place.name}</p>
            <p>{place.address}</p>
            {searchAlongRouteResults.detours && searchAlongRouteResults.detours[index] && (
              <p>Detour: {searchAlongRouteResults.detours[index].detourDuration} ({searchAlongRouteResults.detours[index].detourDistance})</p>
            )}
            {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
            {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
          </div>
        ))}
      </div>
    );
  }, [searchAlongRouteResults]);

  // Render analyze route results
  const renderAnalyzeRouteResults = useMemo(() => {
    if (!analyzeRouteResult) {
      return null;
    }

    return (
      <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-sm">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Route Analysis</h3>
        <div className="text-sm text-text-secondary">
          {analyzeRouteResult.traffic_conditions && (
            <p><strong>Traffic:</strong> {analyzeRouteResult.traffic_conditions}</p>
          )}
          {analyzeRouteResult.road_closures && analyzeRouteResult.road_closures.length > 0 && (
            <div>
              <p className="font-medium mt-2">Road Closures:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.road_closures.map((closure, index) => (
                  <li key={index}>{closure.description} (Impact: {closure.impact})</li>
                ))}
              </ul>
            </div>
          )}
          {analyzeRouteResult.events && analyzeRouteResult.events.length > 0 && (
            <div>
              <p className="font-medium mt-2">Events:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.events.map((event, index) => (
                  <li key={index}>{event.description} (Type: {event.type})</li>
                ))}
              </ul>
            </div>
          )}
          {!analyzeRouteResult.traffic_conditions &&
           (!analyzeRouteResult.road_closures || analyzeRouteResult.road_closures.length === 0) &&
           (!analyzeRouteResult.events || analyzeRouteResult.events.length === 0) && (
            <p>No specific incidents or events reported for this route at the moment.</p>
          )}
        </div>
      </div>
    );
  }, [analyzeRouteResult]);

  // Render report on navigation results (simple confirmation)
  const renderReportOnNavigationResult = useMemo(() => {
    if (!reportOnNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Report Submitted Successfully!</p>
        <p className="text-sm">Confirmation: {reportOnNavigationResult.status || 'Report received.'}</p>
      </div>
    );
  }, [reportOnNavigationResult]);

  // Render update navigation results (simple confirmation)
  const renderUpdateNavigationResult = useMemo(() => {
    if (!updateNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Navigation Updated Successfully!</p>
        <p className="text-sm">Response: {updateNavigationResult.status || JSON.stringify(updateNavigationResult)}</p>
      </div>
    );
  }, [updateNavigationResult]);

  // Render stop navigation results (simple confirmation)
  const renderStopNavigationResult = useMemo(() => {
    if (!stopNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-gray-100 border border-gray-400 text-gray-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Navigation Stopped!</p>
        <p className="text-sm">{stopNavigationResult.message || 'Navigation session has ended.'}</p>
      </div>
    );
  }, [stopNavigationResult]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError || reportOnNavigationError || updateNavigationError || stopNavigationError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError || reportOnNavigationError || updateNavigationError || stopNavigationError}</span>
          </div>
        )}

        {/* Search Bar and Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search all items (address, type, name)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
              setGeocodingError('');
              // Hide other forms
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
          <button
            onClick={() => {
              setShowDirectionsForm(!showDirectionsForm);
              setDirectionsError('');
              setDirectionsResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300 shadow"
          >
            {showDirectionsForm ? 'Cancel Directions' : 'Get Directions'}
          </button>
          <button
            onClick={() => {
              setShowNavigationForm(!showNavigationForm);
              setNavigationError('');
              setNavigationResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-300 shadow"
          >
            {showNavigationForm ? 'Cancel Navigation' : 'Start Navigation'}
          </button>
          <button
            onClick={() => {
              setShowSearchAlongRouteForm(!showSearchAlongRouteForm);
              setSearchAlongRouteError('');
              setSearchAlongRouteResults(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors duration-300 shadow"
          >
            {showSearchAlongRouteForm ? 'Cancel Search' : 'Search Along Route'}
          </button>
           <button
            onClick={() => {
              setShowAnalyzeRouteForm(!showAnalyzeRouteForm);
              setAnalyzeRouteError('');
              setAnalyzeRouteResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-300 shadow"
          >
            {showAnalyzeRouteForm ? 'Cancel Analysis' : 'Analyze Route'}
          </button>
          <button
            onClick={() => {
              setShowReportOnNavigationForm(!showReportOnNavigationForm);
              setReportOnNavigationError('');
              setReportOnNavigationResult(null);
              setReportOnNavigationData({ eventType: '', description: '', latitude: '', longitude: '' }); // Reset form data
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-300 shadow"
          >
            {showReportOnNavigationForm ? 'Cancel Report' : 'Report Incident'}
          </button>
          <button
            onClick={() => {
              setShowUpdateNavigationForm(!showUpdateNavigationForm);
              setUpdateNavigationError('');
              setUpdateNavigationResult(null);
              setUpdateNavigationData({ trafficConditions: '', roadClosures: '', events: '', latitude: '', longitude: '' }); // Reset form data
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors duration-300 shadow"
          >
            {showUpdateNavigationForm ? 'Cancel Update' : 'Update Navigation'}
          </button>
          {showStopNavigationButton && ( // Only show if a route is active
            <button
              onClick={handleStopNavigation}
              className={`whitespace-nowrap px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors duration-300 shadow ${
                stopNavigationLoading ? 'cursor-not-allowed opacity-70' : ''
              }`}
              disabled={stopNavigationLoading || !currentRouteId}
            >
              {stopNavigationLoading ? 'Stopping...' : 'Stop Navigation'}
            </button>
          )}
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Existing Show Layers */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          {/* Existing Property Type Filter */}
          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* NEW: Property Status Filter */}
          <div>
            <label htmlFor="propertyStatusFilter" className="block text-sm font-medium text-text-secondary mb-1">Property Status:</label>
            <select
              id="propertyStatusFilter"
              value={propertyStatusFilter}
              onChange={(e) => setPropertyStatusFilter(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="vacant">Vacant</option>
              <option value="occupied">Occupied</option>
              <option value="under_renovation">Under Renovation</option>
            </select>
          </div>

          {/* NEW: Rental Price Range */}
          <div>
            <label htmlFor="minRentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Min Rental Price:</label>
            <input
              type="number"
              id="minRentalPrice"
              value={minRentalPrice}
              onChange={(e) => setMinRentalPrice(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              placeholder="e.g., 50000"
            />
          </div>
          <div>
            <label htmlFor="maxRentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Max Rental Price:</label>
            <input
              type="number"
              id="maxRentalPrice"
              value={maxRentalPrice}
              onChange={(e) => setMaxRentalPrice(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              placeholder="e.g., 200000"
            />
          </div>

          {/* NEW: Bedrooms Range */}
          <div>
            <label htmlFor="minBedrooms" className="block text-sm font-medium text-text-secondary mb-1">Min Bedrooms:</label>
            <input
              type="number"
              id="minBedrooms"
              value={minBedrooms}
              onChange={(e) => setMinBedrooms(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              placeholder="e.g., 2"
            />
          </div>
          <div>
            <label htmlFor="maxBedrooms" className="block text-sm font-medium text-text-secondary mb-1">Max Bedrooms:</label>
            <input
              type="number"
              id="maxBedrooms"
              value={maxBedrooms}
              onChange={(e) => setMaxBedrooms(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              placeholder="e.g., 4"
            />
          </div>

          {/* Existing Utility Type Filter */}
          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* NEW: Utility Status Filter */}
          <div>
            <label htmlFor="utilityStatusFilter" className="block text-sm font-medium text-text-secondary mb-1">Utility Status:</label>
            <select
              id="utilityStatusFilter"
              value={utilityStatusFilter}
              onChange={(e) => setUtilityStatusFilter(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="operational">Operational</option>
              <option value="under_maintenance">Under Maintenance</option>
              <option value="faulty">Faulty</option>
            </select>
          </div>

          {/* NEW: Sort By */}
          <div>
            <label htmlFor="sortBy" className="block text-sm font-medium text-text-secondary mb-1">Sort By:</label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              <option value="createdAt">Date Added</option>
              <option value="rentalPrice">Rental Price (Properties)</option>
              <option value="bedrooms">Bedrooms (Properties)</option>
              <option value="name">Name (Utilities)</option>
              <option value="type">Type</option>
              <option value="status">Status</option>
            </select>
          </div>

          {/* NEW: Sort Order */}
          <div>
            <label htmlFor="sortOrder" className="block text-sm font-medium text-text-secondary mb-1">Sort Order:</label>
            <select
              id="sortOrder"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>

          {/* Apply Filters Button (triggers fetchMapData) */}
          <div className="md:col-span-full flex justify-end">
            <button
              onClick={fetchMapData}
              className="px-6 py-2 bg-primary-DEFAULT text-white rounded-md hover:bg-primary-dark transition-colors duration-300 shadow"
              disabled={loading}
            >
              {loading ? 'Applying...' : 'Apply Filters'}
            </button>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   {/* Add status selection for utility points if you want to manually set initial status */}
                  <div className="md:col-span-2">
                    <label htmlFor="utilityStatus" className="block text-sm font-medium text-text-secondary mb-1">Status</label>
                    <select
                      name="status"
                      value={addFormData.status}
                      onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    >
                      <option value="operational">Operational</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="faulty">Faulty</option>
                    </select>
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Directions Form (Conditional) */}
        {showDirectionsForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Get Directions</h3>
            <form onSubmit={handleGetDirections} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="directionsOrigin" className="block text-sm font-medium text-text-secondary mb-1">Origin (e.g., "MY_LOCATION", "Estate Gate", or an address)</label>
                <input type="text" id="directionsOrigin" value={directionsOrigin} onChange={(e) => setDirectionsOrigin(e.target.value)}
                  placeholder="e.g., MY_LOCATION"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="directionsDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Plot 15B", "Water Pump A", or an address)</label>
                <input type="text" id="directionsDestination" required value={directionsDestination} onChange={(e) => setDirectionsDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="travelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="travelMode" value={directionsTravelMode} onChange={(e) => setDirectionsTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    directionsLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600'
                  }`}
                  disabled={directionsLoading}
                >
                  {directionsLoading ? 'Getting Directions...' : 'Get Directions'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Navigation Form (Conditional) */}
        {showNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Start Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              This will attempt to start live navigation in Google Maps.
            </p>
            <form onSubmit={handleStartNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="navigationDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Estate Office", "Faulty Transformer", or an address)</label>
                <input type="text" id="navigationDestination" required value={navigationDestination} onChange={(e) => setNavigationDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="navigationTravelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="navigationTravelMode" value={navigationTravelMode} onChange={(e) => setNavigationTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    navigationLoading ? 'bg-purple-300 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600'
                  }`}
                  disabled={navigationLoading}
                >
                  {navigationLoading ? 'Starting Navigation...' : 'Start Navigation'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search Along Route Form (Conditional) */}
        {showSearchAlongRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Search Along Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Requires an active route. Please get directions or start navigation first.
            </p>
            <form onSubmit={handleSearchAlongRoute} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="searchAlongRouteQuery" className="block text-sm font-medium text-text-secondary mb-1">Search Query (e.g., "water pump", "gas station", "restaurant")</label>
                <input type="text" id="searchAlongRouteQuery" required value={searchAlongRouteQuery} onChange={(e) => setSearchAlongRouteQuery(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    searchAlongRouteLoading || !currentRouteId ? 'bg-orange-300 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600'
                  }`}
                  disabled={searchAlongRouteLoading || !currentRouteId}
                >
                  {searchAlongRouteLoading ? 'Searching...' : 'Search Along Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {/* Analyze Route Form (Conditional - simplified, just a button) */}
        {showAnalyzeRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Analyze Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Get real-time traffic, road closures, and event information for the active route.
            </p>
            <div className="md:col-span-2">
                <button
                  type="button" // Use type="button" to prevent form submission
                  onClick={handleAnalyzeRoute}
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    analyzeRouteLoading || !currentRouteId ? 'bg-green-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600'
                  }`}
                  disabled={analyzeRouteLoading || !currentRouteId}
                >
                  {analyzeRouteLoading ? 'Analyzing...' : 'Analyze Current Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
          </div>
        )}

        {/* Report on Navigation Form (Conditional) */}
        {showReportOnNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Report Incident on Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Report an event or issue along the currently active route.
            </p>
            <form onSubmit={handleReportOnNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="eventType" className="block text-sm font-medium text-text-secondary mb-1">Event Type</label>
                <select id="eventType" name="eventType" required value={reportOnNavigationData.eventType} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="">Select Event Type</option>
                  <option value="traffic_jam">Traffic Jam</option>
                  <option value="road_closure">Road Closure</option>
                  <option value="accident">Accident</option>
                  <option value="construction">Construction</option>
                  <option value="hazard">Hazard</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-text-secondary mb-1">Description</label>
                <textarea id="description" name="description" required value={reportOnNavigationData.description} onChange={handleReportFormChange}
                  rows="3"
                  placeholder="Briefly describe the incident (e.g., 'Heavy traffic near market', 'Pothole on main road')"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                ></textarea>
              </div>
              {/* Optional: Location fields for the report */}
              <p className="md:col-span-2 text-sm text-text-secondary mb-1">
                (Optional) Click on the map to set the precise location of the incident, or manually enter coordinates.
              </p>
              <div>
                <label htmlFor="reportLatitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" id="reportLatitude" name="latitude" value={reportOnNavigationData.latitude} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="reportLongitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" id="reportLongitude" name="longitude" value={reportOnNavigationData.longitude} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    reportOnNavigationLoading || !currentRouteId ? 'bg-red-300 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600'
                  }`}
                  disabled={reportOnNavigationLoading || !currentRouteId}
                >
                  {reportOnNavigationLoading ? 'Reporting...' : 'Submit Report'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {/* Update Navigation Form (Conditional) */}
        {showUpdateNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Update Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              Update the active navigation session with new information. All fields are optional; leave empty to just refresh.
            </p>
            <form onSubmit={handleUpdateNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="trafficConditions" className="block text-sm font-medium text-text-secondary mb-1">Traffic Conditions</label>
                <input type="text" id="trafficConditions" name="trafficConditions" value={updateNavigationData.trafficConditions} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'heavy_traffic', 'clear'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="roadClosures" className="block text-sm font-medium text-text-secondary mb-1">Road Closures (comma-separated)</label>
                <input type="text" id="roadClosures" name="roadClosures" value={updateNavigationData.roadClosures} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'Main Street closed', 'Bridge out on North Rd'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="events" className="block text-sm font-medium text-text-secondary mb-1">Events (comma-separated)</label>
                <input type="text" id="events" name="events" value={updateNavigationData.events} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'Parade on High Street', 'Construction on ring road'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              {/* Optional: Current Location for the update */}
              <p className="md:col-span-2 text-sm text-text-secondary mb-1">
                (Optional) Update current location. Click on the map or manually enter coordinates.
              </p>
              <div>
                <label htmlFor="updateLatitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" id="updateLatitude" name="latitude" value={updateNavigationData.latitude} onChange={handleUpdateFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="updateLongitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" id="updateLongitude" name="longitude" value={updateNavigationData.longitude} onChange={handleUpdateFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    updateNavigationLoading || !currentRouteId ? 'bg-teal-300 cursor-not-allowed' : 'bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-600'
                  }`}
                  disabled={updateNavigationLoading || !currentRouteId}
                >
                  {updateNavigationLoading ? 'Updating...' : 'Update Navigation'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200 relative">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        utility.status === 'faulty' ? L.icon({
                            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1000/1000676.png',
                            iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32],
                            className: 'filter brightness-75 hue-rotate-180 saturate-150'
                        }) :
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className={`capitalize font-bold ${utility.status === 'faulty' ? 'text-red-600' : utility.status === 'under_maintenance' ? 'text-orange-500' : 'text-green-600'}`}>
                            {utility.status?.replace(/_/g, ' ') || 'N/A'}
                          </span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Markers for Search Along Route Results */}
              {searchAlongRouteResults && searchAlongRouteResults.places && searchAlongRouteResults.places.map((place) => (
                <Marker
                  key={place.id}
                  position={[place.latitude, place.longitude]} // Assuming place object has latitude/longitude
                  icon={L.icon({
                    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684809.png', // Example: a generic pin icon for found places
                    iconSize: [32, 32],
                    iconAnchor: [16, 32],
                    popupAnchor: [0, -32]
                  })}
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">{place.name}</div>
                    <div className="text-sm text-text-secondary">
                      <p>{place.address}</p>
                      {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
                      {place.detourDuration && place.detourDistance && (
                        <p>Detour: {place.detourDuration} ({place.detourDistance})</p>
                      )}
                      {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
                    </div>
                  </Popup>
                </Marker>
              ))}


              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
              {showReportOnNavigationForm && <LocationMarker onMapClick={handleMapClick} />}
              {showUpdateNavigationForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
            {renderRouteOnMap}
            {renderNavigationSummary}
            {renderSearchAlongRouteResults}
            {renderAnalyzeRouteResults}
            {renderReportOnNavigationResult}
            {renderUpdateNavigationResult}
            {renderStopNavigationResult} {/* Display stop confirmation */}
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;