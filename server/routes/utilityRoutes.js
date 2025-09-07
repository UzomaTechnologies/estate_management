import express from 'express'
const router = express.Router();
import {getAllUtilityPointsPublic,createUtilityPoint, getUtilityPointById, updateUtilityPoint, deleteUtilityPoint } from '../controllers/utilityController.js';
import {protect, authorize } from '../middleware/authMiddleware.js'

    // Public route to get all utility points for map display
router.get('/public', getAllUtilityPointsPublic);

// Protected routes for managing utility points (e.g., for estate managers)
router.post('/', protect, authorize(['estate_manager', 'maintenance_staff']),createUtilityPoint);
router.get('/:id', protect,getUtilityPointById);
router.put('/:id', protect, authorize(['estate_manager', 'maintenance_staff']), updateUtilityPoint);
router.delete('/:id', protect, authorize(['estate_manager']), deleteUtilityPoint);

export default router;