// server/controllers/mapController.js
import maps_navigation from '@googlemaps/google-maps-services-js'; // Assuming this is how you'd import the tool

// @desc    Get directions between two points
// @route   POST /api/map/directions
// @access  Private (estate_manager, maintenance_staff, resident)
export const findDirections = async (req, res, next) => {
  const { origin, destination, travelMode, waypoints, avoid, departureDatetime, arrivalDatetime } = req.body;

  if (!destination) {
    return res.status(400).json({ message: 'Destination is required for directions.' });
  }

  try {
    // Call the maps_navigation tool
    const directionsSummary = await maps_navigation.find_directions({
      origin: origin || maps_navigation.UserLocation.MY_LOCATION, // Default to MY_LOCATION if origin not provided
      destination,
      travel_mode: travelMode ? maps_navigation.TravelMode[travelMode.toUpperCase()] : maps_navigation.TravelMode.DRIVING, // Default to DRIVING
      waypoints,
      avoid: avoid ? avoid.map(a => maps_navigation.Avoid[a.toUpperCase()]) : undefined,
      departure_datetime: departureDatetime,
      arrival_datetime: arrivalDatetime,
    });

    if (typeof directionsSummary === 'string' && directionsSummary.includes('Error')) {
      // Handle tool errors (e.g., "No routes found")
      return res.status(400).json({ message: directionsSummary });
    }

    res.json(directionsSummary);
  } catch (error) {
    console.error('Error finding directions:', error);
    // Pass error to global error handler
    next(error);
  }
};


// @desc    Start navigation to a destination
// @route   POST /api/map/navigate
// @access  Private (estate_manager, maintenance_staff, resident)
export const startNavigation = async (req, res, next) => {
  const { destination, travelMode, waypoints, avoid } = req.body;

  if (!destination) {
    return res.status(400).json({ message: 'Destination is required to start navigation.' });
  }

  try {
    // Call the maps_navigation tool's navigate function
    const navigationSummary = await maps_navigation.navigate({
      destination,
      travel_mode: travelMode ? maps_navigation.TravelMode[travelMode.toUpperCase()] : maps_navigation.TravelMode.DRIVING, // Default to DRIVING
      waypoints,
      avoid: avoid ? avoid.map(a => maps_navigation.Avoid[a.toUpperCase()]) : undefined,
    });

    if (typeof navigationSummary === 'string' && navigationSummary.includes('Error')) {
      // Handle tool errors (e.g., "No routes found")
      return res.status(400).json({ message: navigationSummary });
    }

    res.json(navigationSummary);
  } catch (error) {
    console.error('Error starting navigation:', error);
    next(error);
  }
};


// @desc    Search for places along a route
// @route   POST /api/map/search-along-route
// @access  Private (estate_manager, maintenance_staff, resident)
export const searchAlongRoute = async (req, res, next) => {
  const { query, routeId } = req.body;

  if (!query) {
    return res.status(400).json({ message: 'Search query is required.' });
  }
  if (!routeId) {
    return res.status(400).json({ message: 'A route ID is required to search along a route. Please get directions or start navigation first.' });
  }

  try {
    // Call the maps_navigation tool's search_along_route function
    const searchResults = await maps_navigation.search_along_route({
      query,
      routeId,
    });

    if (typeof searchResults === 'string' && searchResults.includes('Error')) {
      // Handle tool errors (e.g., "No places found")
      return res.status(400).json({ message: searchResults });
    }

    res.json(searchResults);
  } catch (error) {
    console.error('Error searching along route:', error);
    next(error);
  }
};

// @desc    Analyze an existing route for real-time information
// @route   POST /api/map/analyze-route
// @access  Private (estate_manager, maintenance_staff, resident)
export const analyzeRoute = async (req, res, next) => {
  const { routeId } = req.body;

  if (!routeId) {
    return res.status(400).json({ message: 'A route ID is required to analyze a route. Please get directions or start navigation first.' });
  }

  try {
    // Call the maps_navigation tool's analyze_route function
    const routeAnalysis = await maps_navigation.analyze_route({
      route_id: routeId, // Use route_id as required by the tool
    });

    if (typeof routeAnalysis === 'string' && routeAnalysis.includes('Error')) {
      // Handle tool errors (e.g., "Route not found", "No analysis available")
      return res.status(400).json({ message: routeAnalysis });
    }

    res.json(routeAnalysis);
  } catch (error) {
    console.error('Error analyzing route:', error);
    next(error);
  }
};


//@desc    Report on ongoing navigation (e.g., incident, traffic, road closure)
// @route   POST /api/map/report-on-navigation
// @access  Private (estate_manager, maintenance_staff, resident)
export const reportOnNavigation = async (req, res, next) => {
  const { routeId, event_type, description, latitude, longitude } = req.body;

  if (!routeId) {
    return res.status(400).json({ message: 'A route ID is required to report on navigation.' });
  }
  if (!event_type || !description) {
    return res.status(400).json({ message: 'Event type and description are required for the report.' });
  }

  try {
    const options = {
      route_id: routeId,
      event_type: event_type,
      description: description,
    };

    // Optionally add location if provided
    if (latitude != null && longitude != null) {
      options.location = { latitude, longitude };
    }

    // Call the maps_navigation tool's report_on_navigation function
    const reportResult = await maps_navigation.report_on_navigation(options);

    if (typeof reportResult === 'string' && reportResult.includes('Error')) {
      // Handle tool errors (e.g., "Invalid route ID", "Failed to report")
      return res.status(400).json({ message: reportResult });
    }

    res.json(reportResult); // This will typically return a success message or confirmation
  } catch (error) {
    console.error('Error reporting on navigation:', error);
    next(error);
  }
};

// @desc    Update an ongoing navigation session
// @route   POST /api/map/update-navigation
// @access  Private (estate_manager, maintenance_staff, resident)
export const updateNavigation = async (req, res, next) => {
  const {
    routeId,
    traffic_conditions,
    road_closures,
    events,
    current_location
  } = req.body; // current_location should be {latitude, longitude}

  if (!routeId) {
    return res.status(400).json({ message: 'A route ID is required to update navigation.' });
  }

  try {
    const options = {
      route_id: routeId,
    };

    if (traffic_conditions) {
      options.traffic_conditions = traffic_conditions;
    }
    if (road_closures && road_closures.length > 0) {
      // Assuming road_closures is an array of strings or objects.
      // For simplicity, we'll pass it as is. In a real scenario, you might parse/validate this more.
      options.road_closures = road_closures;
    }
    if (events && events.length > 0) {
      // Assuming events is an array of strings or objects.
      options.events = events;
    }
    if (current_location && current_location.latitude != null && current_location.longitude != null) {
      options.current_location = current_location;
    }

    // Call the maps_navigation tool's update_navigation function
    const updateResult = await maps_navigation.update_navigation(options);

    if (typeof updateResult === 'string' && updateResult.includes('Error')) {
      // Handle tool errors (e.g., "Invalid route ID", "Failed to update")
      return res.status(400).json({ message: updateResult });
    }

    res.json(updateResult); // This will typically return a success message or updated status
  } catch (error) {
    console.error('Error updating navigation:', error);
    next(error);
  }
};

// @desc    Stop an ongoing navigation session
// @route   POST /api/map/stop-navigation
// @access  Private (estate_manager, maintenance_staff, resident)
export const stopNavigation = async (req, res, next) => {
  try {
    // The maps_navigation.stop_navigation() tool typically doesn't require any parameters.
    // It simply signals the end of the current navigation.
    const stopResult = await maps_navigation.stop_navigation();

    if (typeof stopResult === 'string' && stopResult.includes('Error')) {
      // Handle tool errors if any (though less common for stop_navigation)
      return res.status(400).json({ message: stopResult });
    }

    // Reset currentRouteId on the server side if you were tracking it for the session
    // (This example assumes routeId is managed client-side, but good to know for server-side state)
    // You might also clear any session-specific navigation data here.

    res.json({ message: 'Navigation stopped successfully.', details: stopResult });
  } catch (error) {
    console.error('Error stopping navigation:', error);
    next(error);
  }
};