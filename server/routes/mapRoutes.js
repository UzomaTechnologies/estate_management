// server/routes/mapRoutes.js
import express from 'express'
const router = express.Router();
import { findDirections,
     startNavigation, 
     searchAlongRoute, 
     analyzeRoute, 
      reportOnNavigation,
      updateNavigation,
      stopNavigation
    } from '../controllers/mapController.js'; // We'll create this controller
import { protect, authorize } from '../middleware/authMiddleware.js'; // Assuming you want to protect this route

// Route to get directions
router.post('/directions', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), findDirections);
// Route to start navigation
router.post('/navigate', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), startNavigation); // Add this line

// Route to search along a route
router.post('/search-along-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), searchAlongRoute); // Add this line


// Route to analyze an existing route
router.post('/analyze-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), analyzeRoute); // Add this line

// Route to report on ongoing navigation
router.post('/report-on-navigation', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), reportOnNavigation); // Add this line

// Route to update ongoing navigation
router.post('/update-navigation', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), updateNavigation); // Add this line

// Route to stop ongoing navigation
router.post('/stop-navigation', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), stopNavigation); // Add this line


export default router;