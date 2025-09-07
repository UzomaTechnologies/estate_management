// client/src/pages/Payment/PaymentPage.js
import React, { useState, useEffect } from 'react';
import { PaystackButton } from 'react-paystack';
import api from '../../services/api'; // Your Axios instance for backend calls
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link, useLocation } from 'react-router-dom';

function PaymentPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation(); // To get query parameters

  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [propertyId, setPropertyId] = useState(''); // Optional: if payment is property-specific
  const [utilityId, setUtilityId] = useState('');   // Optional: if payment is utility-specific
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Parse query parameters for pre-filling payment details
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const prefillAmount = params.get('amount');
    const prefillDescription = params.get('description');
    const prefillPropertyId = params.get('propertyId');
    const prefillUtilityId = params.get('utilityId');

    if (prefillAmount) setAmount(prefillAmount);
    if (prefillDescription) setDescription(prefillDescription);
    if (prefillPropertyId) setPropertyId(prefillPropertyId);
    if (prefillUtilityId) setUtilityId(prefillUtilityId);
  }, [location.search]);

  // Paystack configuration object
  const paystackConfig = {
    // Generate a unique reference. It's good practice to generate this on the backend
    // during the initialize step and pass it to the frontend, but for direct PaystackButton,
    // we can generate it here and then verify it.
    reference: `ESTATE_PAY_${new Date().getTime()}_${Math.random().toString(36).substring(2, 9)}`,
    email: user?.email || '', // Use the logged-in user's email
    amount: parseFloat(amount) * 100, // Paystack expects amount in kobo
    publicKey: process.env.REACT_APP_PAYSTACK_PUBLIC_KEY,
    metadata: {
      userId: user?._id,
      description: description,
      propertyId: propertyId || undefined,
      utilityId: utilityId || undefined,
    }
  };

  const handlePaystackSuccess = async (response) => {
    setMessage('Payment successful! Verifying transaction...');
    setLoading(true);
    try {
      // Call your backend to verify the transaction reference with Paystack
      const verificationRes = await api.get(`/api/payments/verify/${response.reference}`);
      if (verificationRes.data.data && verificationRes.data.data.status === 'success') {
        setMessage(`Payment fully verified: ${verificationRes.data.message}`);
        setIsSuccess(true);
        // You might want to navigate to a success page or dashboard after full verification
        // navigate('/dashboard?paymentStatus=success');
      } else {
        setMessage(`Payment successful but verification failed: ${verificationRes.data.message || 'Unknown error'}. Please contact support with reference: ${response.reference}`);
        setIsSuccess(false);
      }
    } catch (error) {
      console.error('Payment verification failed:', error);
      setMessage(`Verification failed: ${error.response?.data?.message || error.message}. Please contact support with reference: ${response.reference}`);
      setIsSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  const handlePaystackClose = () => {
    setMessage('Payment window closed. You can try again.');
    setIsSuccess(false);
    setLoading(false); // Ensure loading state is reset
  };

  const PaystackButtonProps = {
    ...paystackConfig,
    text: "Pay Now",
    onSuccess: handlePaystackSuccess,
    onClose: handlePaystackClose,
    disabled: loading || !amount || parseFloat(amount) <= 0 || !description || !user?.email,
    className: `w-full py-3 mt-4 text-white font-semibold rounded-md shadow-md transition duration-300 ${
      loading || !amount || parseFloat(amount) <= 0 || !description || !user?.email ? 'bg-gray-400 cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark'
    }`
  };

  // Redirect if not logged in
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen bg-background-light">
        <p className="text-xl text-text-secondary">Please log in to access this page.</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-8rem)] py-8 px-4 bg-background-light">
      <div className="max-w-md w-full bg-background-paper p-8 rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold text-primary-dark mb-6 text-center">Make a Payment</h2>
        <p className="text-text-secondary text-center mb-4">
          Logged in as: <span className="font-semibold">{user.email}</span>
        </p>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-text-secondary mb-1">Payment Description</label>
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Rent Payment, Electricity Bill"
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-base"
            />
          </div>
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-text-secondary mb-1">Amount (NGN)</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g., 50000"
              min="100" // Minimum amount in Naira (1 NGN = 100 kobo)
              step="any"
              required
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-base"
            />
          </div>
          {/* Optional: Fields for propertyId and utilityId if needed */}
          <div>
            <label htmlFor="propertyId" className="block text-sm font-medium text-text-secondary mb-1">Property ID (Optional)</label>
            <input
              type="text"
              id="propertyId"
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
              placeholder="e.g., 60f7e7a7c7c7c7c7c7c7c7c7"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-base"
            />
          </div>
          <div>
            <label htmlFor="utilityId" className="block text-sm font-medium text-text-secondary mb-1">Utility ID (Optional)</label>
            <input
              type="text"
              id="utilityId"
              value={utilityId}
              onChange={(e) => setUtilityId(e.target.value)}
              placeholder="e.g., 60f7e7a7c7c7c7c7c7c7c7c8"
              className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-base"
            />
          </div>

          {message && (
            <div className={`p-3 rounded-md text-sm ${isSuccess ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message}
            </div>
          )}

          <PaystackButton {...PaystackButtonProps} />
        </form>

        <div className="mt-6 text-center">
          <Link to="/dashboard" className="text-primary-DEFAULT hover:underline text-sm">Back to Dashboard</Link>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;