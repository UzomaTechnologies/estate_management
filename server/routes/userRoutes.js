import express from 'express';
import { getUsers, getUserById, updateUser, deleteUser } from '../controllers/userController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, authorize('estate_manager'), getUsers); // Only estate managers can get all users

router.get('/:id',protect, getUserById) // Any authenticated user can get a user by ID (potentially restrict access to own profile or admin view)
router.put('/:id',protect, authorize('estate_manager', 'landlord', 'tenant', 'security_personnel', 'maintenance_staff', 'vendor'), updateUser) // Users can update their own profile, managers can update any
router.delete('/:id', protect, authorize('estate_manager'), deleteUser); // Only estate managers can delete users

export default router;