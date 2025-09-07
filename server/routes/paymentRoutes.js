// server/routes/paymentRoutes.js
import express from 'express';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { initializePayment, verifyPayment, getPayments } from '../controllers/paymentController.js';

const router = express.Router();

// @desc    Initialize a new payment with Paystack
// @route   POST /api/payments/initialize
// @access  Private (Any authenticated user can initiate a payment)
router.post('/initialize', protect, initializePayment);

// @desc    Verify a Paystack payment by reference
// @route   GET /api/payments/verify/:reference
// @access  Private (Authenticated users can verify their own payments, estate_manager can verify all)
router.get('/verify/:reference', protect, verifyPayment);

// @desc    Get all payments (typically for administrative overview)
// @route   GET /api/payments
// @access  Private (Estate manager only)
router.get('/', protect, authorize(['estate_manager']), getPayments);

export default router;