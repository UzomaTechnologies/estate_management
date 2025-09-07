import axios from 'axios';

const OPENCAGE_API_KEY = process.env.REACT_APP_OPENCAGE_API_KEY;
const OPENCAGE_BASE_URL = 'https://api.opencagedata.com/geocode/v1/json';

const geocode = async (address) => {
  if (!OPENCAGE_API_KEY) {
    console.error('OpenCage API key is not set in environment variables.');
    throw new Error('Geocoding service not configured.');
  }

  // Add 'Nigeria' to the query to bias results towards the country
  const query = `${address}, Nigeria`;

  try {
    const response = await axios.get(OPENCAGE_BASE_URL, {
      params: {
        q: query,
        key: OPENCAGE_API_KEY,
        language: 'en',
        pretty: 1,
        no_annotations: 1, // Exclude extra metadata for cleaner response
      },
    });

    if (response.data && response.data.results.length > 0) {
      const firstResult = response.data.results[0];
      return {
        latitude: firstResult.geometry.lat,
        longitude: firstResult.geometry.lng,
        formattedAddress: firstResult.formatted,
      };
    } else {
      throw new Error('No results found for the given address.');
    }
  } catch (error) {
    console.error('Geocoding error:', error.response ? error.response.data : error.message);
    throw new Error(`Geocoding failed: ${error.response?.data?.status?.message || error.message}`);
  }
};

const reverseGeocode = async (latitude, longitude) => {
  if (!OPENCAGE_API_KEY) {
    console.error('OpenCage API key is not set in environment variables.');
    throw new Error('Geocoding service not configured.');
  }

  try {
    const response = await axios.get(OPENCAGE_BASE_URL, {
      params: {
        q: `${latitude}+${longitude}`,
        key: OPENCAGE_API_KEY,
        language: 'en',
        pretty: 1,
        no_annotations: 1,
      },
    });

    if (response.data && response.data.results.length > 0) {
      const firstResult = response.data.results[0];
      return {
        formattedAddress: firstResult.formatted,
        components: firstResult.components, // Detailed address components
      };
    } else {
      throw new Error('No address found for these coordinates.');
    }
  } catch (error) {
    console.error('Reverse geocoding error:', error.response ? error.response.data : error.message);
    throw new Error(`Reverse geocoding failed: ${error.response?.data?.status?.message || error.message}`);
  }
};

export { geocode, reverseGeocode };