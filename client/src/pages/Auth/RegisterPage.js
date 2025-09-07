import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../services/api'; // To fetch properties for registration
import { Link as RouterLink } from 'react-router-dom';

function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    password: '',
    role: 'tenant', // Default role
    associatedPropertyId: '',
  });
  const [properties, setProperties] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [propertiesLoading, setPropertiesLoading] = useState(true);
  const { register } = useAuth();

  //useEffect(() => {
    //const fetchProperties = async () => {
      //try {
      //  const response = await api.get('/properties/public'); // Ensure this backend endpoint is active
      //  setProperties(response.data);
      //} catch (err) {
      //  console.error('Failed to fetch properties:', err);
      //  setError('Could not load properties. Please try again later.');
      //} finally {
      //  setPropertiesLoading(false);
     // }
    //};
   // fetchProperties();
  //}, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.role && ['landlord', 'tenant'].includes(formData.role) && !formData.associatedPropertyId) {
      setError('Please select an associated property.');
      setLoading(false);
      return;
    }

    try {
      const dataToRegister = { ...formData };
      if (!['landlord', 'tenant'].includes(formData.role)) {
        delete dataToRegister.associatedPropertyId;
      }
      
      await register(dataToRegister);
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-8rem)] py-8">
      <div className="bg-background-paper p-8 rounded-lg shadow-xl w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-primary-dark">Register for Estate Manager</h1>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-text-secondary mb-1">First Name</label>
            <input type="text" id="firstName" name="firstName" required autoComplete="given-name" value={formData.firstName} onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-text-secondary mb-1">Last Name</label>
            <input type="text" id="lastName" name="lastName" required autoComplete="family-name" value={formData.lastName} onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">Email Address</label>
            <input type="email" id="email" name="email" required autoComplete="email" value={formData.email} onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-text-secondary mb-1">Phone Number</label>
            <input type="tel" id="phoneNumber" name="phoneNumber" required autoComplete="tel" value={formData.phoneNumber} onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="password" className="block text-sm font-medium text-text-secondary mb-1">Password</label>
            <input type="password" id="password" name="password" required autoComplete="new-password" value={formData.password} onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="role" className="block text-sm font-medium text-text-secondary mb-1">Role</label>
            <select id="role" name="role" value={formData.role} onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              <option value="tenant">Tenant</option>
              <option value="landlord">Landlord</option>
              <option value="vendor">Vendor (Craftsman/Agent)</option>
            </select>
          </div>
          
          {['landlord', 'tenant'].includes(formData.role) && (
            <div className="md:col-span-2">
              <label htmlFor="associatedPropertyId" className="block text-sm font-medium text-text-secondary mb-1">Associated Property</label>
              <select id="associatedPropertyId" name="associatedPropertyId" value={formData.associatedPropertyId} onChange={handleChange} disabled={propertiesLoading}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                {propertiesLoading ? (
                  <option value="" disabled>Loading Properties...</option>
                ) : properties.length === 0 ? (
                  <option value="" disabled>No properties available</option>
                ) : (
                  <>
                    <option value="">Select a property</option>
                    {properties.map((prop) => (
                      <option key={prop._id} value={prop._id}>
                        {prop.address} ({prop.type})
                      </option>
                    ))}
                  </>
                )}
              </select>
              {propertiesLoading && <p className="mt-1 text-sm text-text-secondary">Fetching available properties...</p>}
            </div>
          )}

          <div className="md:col-span-2">
            <button
              type="submit"
              className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                loading || propertiesLoading ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
              }`}
              disabled={loading || propertiesLoading}
            >
              {loading ? 'Registering...' : 'Sign Up'}
            </button>
          </div>
        </form>
        <p className="mt-4 text-center text-sm text-text-secondary">
          Already have an account?{' '}
          <RouterLink to="/login" className="font-medium text-primary-DEFAULT hover:text-primary-dark">
            Sign In
          </RouterLink>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;