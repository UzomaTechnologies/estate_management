import express from 'express';
import { registerUser, loginUser, getDetails} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js'; // Will create this soon

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getDetails); // Protected route to get current user info

export default router;