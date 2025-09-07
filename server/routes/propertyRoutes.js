import express from 'express'
const router = express.Router();
import {getAllProperties, getAllPropertiesPublic, getPublicProperties } from '../controllers/propertyController.js'
import { protect, authorize } from '../middleware/authMiddleware.js'



// Public route to get all properties (useful for map display without auth)
router.get('/public', getAllPropertiesPublic);

// Protected routes (you'd have these already)
//router.post('/', protect, authorize(['estate_manager', 'landlord']), createProperty);
router.get('/', protect, getAllProperties); // This can be adapted for filtered view
//router.get('/:id', protect, getPropertyById);
//router.put('/:id', protect, authorize(['estate_manager', 'landlord']),updateProperty);
//router.delete('/:id', protect, authorize(['estate_manager', 'landlord']),deleteProperty);

export default router;