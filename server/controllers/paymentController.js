// server/controllers/paymentController.js
import axios from 'axios';
import Payment from '../models/Payment.js'; // Adjust path if necessary
import Property from '../models/Property.js'; // Needed for populating property details
import Utility from '../models/UtilityPoint.js';   // Needed for populating utility details

// Paystack API base URL
const PAYSTACK_BASE_URL = 'https://api.paystack.co';

// @desc    Initialize a new payment with Paystack
// @route   POST /api/payments/initialize
// @access  Private
export const initializePayment = async (req, res, next) => {
  const { amount, email, description, propertyId, utilityId } = req.body;

  // Basic validation
  if (!amount || !email || !description) {
    return res.status(400).json({ message: 'Amount, email, and description are required.' });
  }

  // Paystack expects amount in kobo (smallest currency unit), so multiply by 100
  const amountInKobo = Math.round(parseFloat(amount) * 100);

  try {
    const paystackResponse = await axios.post(
      `${PAYSTACK_BASE_URL}/transaction/initialize`,
      {
        email,
        amount: amountInKobo,
        // Optional: Pass metadata to Paystack for context
        metadata: {
          userId: req.user.id,
          description,
          propertyId,
          utilityId,
          // You can add more data here that helps you link the payment later
        },
        callback_url: process.env.NODE_ENV === 'production' 
                      ? `${process.env.CLIENT_URL}/payments/verify` 
                      : `http://localhost:3000/payments/verify`, // Or a generic success page
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (paystackResponse.data.status) {
      // Save an initial 'pending' payment record in your database
      // This helps track payments even if the user doesn't complete it immediately
      const newPayment = await Payment.create({
        user: req.user.id,
        amount: parseFloat(amount), // Store original amount in Naira
        paymentGatewayRef: paystackResponse.data.data.reference,
        status: 'pending',
        description,
        property: propertyId || undefined, // Store ID if provided
        utility: utilityId || undefined,   // Store ID if provided
        gatewayResponse: paystackResponse.data.data, // Store initial Paystack response
      });

      res.status(200).json({
        message: 'Payment initialization successful',
        data: paystackResponse.data.data, // Contains authorization_url and reference
      });
    } else {
      res.status(400).json({ message: paystackResponse.data.message || 'Paystack initialization failed.' });
    }
  } catch (error) {
    console.error('Paystack Initialization Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Server error during payment initialization.', error: error.response?.data || error.message });
    next(error);
  }
};

// @desc    Verify a Paystack payment by reference
// @route   GET /api/payments/verify/:reference
// @access  Private
export const verifyPayment = async (req, res, next) => {
  const { reference } = req.params;

  if (!reference) {
    return res.status(400).json({ message: 'Payment reference is required for verification.' });
  }

  try {
    const paystackResponse = await axios.get(
      `${PAYSTACK_BASE_URL}/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const paystackData = paystackResponse.data.data;

    // Find the payment record in your database
    let payment = await Payment.findOne({ paymentGatewayRef: reference });

    if (!payment) {
      // If no record found in your DB, but Paystack says successful,
      // it means the initialization might not have been recorded due to an error.
      // You might want to create a new record here or flag for manual review.
      // For simplicity, we'll indicate not found in DB but show Paystack status.
      if (paystackData.status === 'success') {
          return res.status(200).json({
              message: 'Payment successful on Paystack, but no matching record found in our database. Please contact support.',
              paystackData: paystackData,
              status: 'success_unrecorded' // Custom status for frontend
          });
      }
      return res.status(404).json({ message: 'Payment record not found in our database.', paystackData: paystackData });
    }

    // Ensure only the user who initiated the payment or an admin can verify
    if (payment.user.toString() !== req.user.id && req.user.role !== 'estate_manager') {
      return res.status(403).json({ message: 'Not authorized to verify this payment.' });
    }

    // Update payment status based on Paystack's response
    if (paystackResponse.data.status && paystackData.status === 'success') {
      // Important: Also verify amount to prevent tampering
      if (paystackData.amount / 100 !== payment.amount) {
          payment.status = 'failed'; // Mark as failed due to amount mismatch
          payment.gatewayResponse = paystackData;
          await payment.save();
          return res.status(400).json({
              message: 'Amount mismatch detected during verification. Payment marked as failed. Please contact support.',
              data: payment,
              paystackData: paystackData
          });
      }

      payment.status = 'success';
      payment.paymentDate = new Date(paystackData.paid_at); // Use Paystack's actual payment time
      // Here, you would implement logic to:
      // 1. Mark a bill as paid (e.g., set `isPaid: true` on a `Bill` model)
      // 2. Update a tenant's ledger/balance
      // 3. Send a confirmation email
      // Example (pseudo-code):
       const bill = await Bill.findOne({ user: payment.user, _id: payment.billId, isPaid: false });
       if (bill) {
          bill.isPaid = true;
          bill.paymentDate = new Date();
        await bill.save();
       }
    } else {
      // Payment failed or was not successful (e.g., abandoned, reversed, failed)
      payment.status = paystackData.status || 'failed'; // Use Paystack status or default to 'failed'
      // You might also want to log more details about the failure reason
    }

    payment.gatewayResponse = paystackData; // Store the full verification response
    await payment.save();

    res.status(200).json({
      message: `Payment status: ${payment.status}`,
      data: payment, // Return your updated payment record
      paystackData: paystackData, // Return Paystack's data for frontend debug/info
    });

  } catch (error) {
    console.error('Paystack Verification Error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Server error during payment verification.', error: error.response?.data || error.message });
    next(error);
  }
};

// @desc    Get all payments (for estate manager)
// @route   GET /api/payments
// @access  Private (estate_manager)
export const getPayments = async (req, res, next) => {
  try {
    // Populate user details, property, and utility for comprehensive view
    const payments = await Payment.find()
      .populate('user', 'firstName lastName email')
      .populate('property', 'address unitNumber') // Adjust fields as needed
      .populate('utility', 'name type'); // Adjust fields as needed

    res.status(200).json(payments);
  } catch (error) {
    next(error);
  }
};