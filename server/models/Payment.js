// server/models/Payment.js

import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  currency: {
    type: String,
    default: 'NGN', // Assuming Nigerian Naira
  },
  paymentGatewayRef: { // Reference ID from Paystack (or other gateway)
    type: String,
    required: true,
    unique: true, // Each Paystack reference should be unique
  },
  status: { // e.g., 'pending', 'success', 'failed', 'reversed'
    type: String,
    enum: ['pending', 'success', 'failed', 'reversed', 'abandoned'],
    default: 'pending',
  },
  paymentDate: {
    type: Date,
    default: Date.now,
  },
  description: { // e.g., 'Rent Payment for Jan 2024', 'Electricity Bill'
    type: String,
    required: true,
  },
  // Optional: Link to a specific property or utility if applicable
  property: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Property',
    required: false,
  },
  utility: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Utility',
    required: false,
  },
  // Store the raw response from the payment gateway for debugging/auditing
  gatewayResponse: {
    type: Object,
    required: false,
  },
}, {
  timestamps: true, // Adds createdAt and updatedAt fields automatically
});

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;