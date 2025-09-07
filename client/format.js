import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

function NotFoundPage() {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '60vh',
          textAlign: 'center',
        }}
      >
        <Typography variant="h1" component="h1" gutterBottom sx={{ fontSize: '6rem', color: 'primary.main' }}>
          404
        </Typography>
        <Typography variant="h4" component="h2" gutterBottom>
          Page Not Found
        </Typography>
        <Typography variant="body1" paragraph>
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </Typography>
        <Button
          component={RouterLink}
          to="/"
          variant="contained"
          sx={{ mt: 3 }}
        >
          Go to Dashboard
        </Button>
      </Box>
    </Container>
  );
}

export default NotFoundPage;



import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <AppBar position="static" color="primary">
      <Toolbar>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit' }}
        >
          Estate Manager
        </Typography>
        <Box>
          {user ? (
            <>
              <Button color="inherit" component={RouterLink} to="/dashboard">
                Dashboard
              </Button>
              <Button color="inherit" component={RouterLink} to="/map">
                Map
              </Button>
              <Button color="inherit" component={RouterLink} to="/payments">
                Payments
              </Button>
              {/* Add more navigation links based on user.role here */}
              {user.role === 'estate_manager' && (
                <Button color="inherit" component={RouterLink} to="/admin/users">
                  Users
                </Button>
              )}
              <Button color="inherit" onClick={logout}>
                Logout ({user.firstName})
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={RouterLink} to="/login">
                Login
              </Button>
              <Button color="inherit" component={RouterLink} to="/register">
                Register
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;




import React from 'react';
import { Box, Typography, Container, Link } from '@mui/material';

function Footer() {
  return (
    <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 3, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Typography variant="body2" align="center">
          &copy; {new Date().getFullYear()} Estate Manager. All rights reserved.
        </Typography>
        <Typography variant="body2" align="center" sx={{ mt: 1 }}>
          <Link href="#" color="inherit" sx={{ mx: 1 }}>Privacy Policy</Link>
          <Link href="#" color="inherit" sx={{ mx: 1 }}>Terms of Service</Link>
          <Link href="#" color="inherit" sx={{ mx: 1 }}>Contact Us</Link>
        </Typography>
        <Typography variant="caption" align="center" display="block" sx={{ mt: 2 }}>
          Powered by MERN Stack & Flutter
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;




{
  "address": "123 Main St, Estate Name",
  "type": "detached",
  "status": "vacant",
  "geoLocation": { "type": "Point", "coordinates": [7.4813, 5.1051] } // Example coordinates for Nigeria
}



# Ensure you are in the 'estate-manager' root directory
cd estate-manager

# Remove the old client directory if it exists, to start fresh
rm -rf client

# Create React project in the client directory
npx create-react-app client

# Navigate into the client directory
cd client

# Install Tailwind CSS and its peer dependencies
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind CSS
npx tailwindcss init -p



/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Scan all JS, JSX, TS, TSX files in src
  ],
  theme: {
    extend: {
      // Custom colors, fonts, spacing etc. can be added here
      colors: {
        primary: {
          light: '#60a5fa', // Blue-400
          DEFAULT: '#3b82f6', // Blue-500
          dark: '#2563eb', // Blue-600
        },
        secondary: {
          light: '#f87171', // Red-400
          DEFAULT: '#ef4444', // Red-500
          dark: '#dc2626', // Red-600
        },
        accent: { // For highlight elements or specific UI parts
          DEFAULT: '#10b981', // Emerald-500
        },
        background: {
          DEFAULT: '#f3f4f6', // Gray-100 for overall background
          paper: '#ffffff', // White for cards/containers
        },
        text: {
          DEFAULT: '#1f2937', // Gray-900
          secondary: '#6b7280', // Gray-500
        },
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'], // Or your preferred font
      },
    },
  },
  plugins: [],
}



@tailwind base;
@tailwind components;
@tailwind utilities;

/* Optional: Add custom global styles or fallback fonts */
body {
  font-family: 'Roboto', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: theme('colors.background.DEFAULT'); /* Use Tailwind config color */
  color: theme('colors.text.DEFAULT'); /* Use Tailwind config color */
}

/* Ensure full height for layout */
#root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}




cd client
npm install react-router-dom axios leaflet react-leaflet chart.js react-chartjs-2
# Note: We're not installing Material-UI here as we're using Tailwind.
# If you want some Material-like components with Tailwind, you might consider Headless UI or Radix UI,
# but for simplicity, we'll build components directly with Tailwind classes.




REACT_APP_API_URL=http://localhost:5000/api


import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Tailwind CSS directives are here
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext'; // We will create this

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider> {/* Wrap the entire app with AuthProvider */}
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();



import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Import pages
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import MapPage from './pages/Map/MapPage'; // Placeholder
import PaymentsPage from './pages/Payments/PaymentsPage'; // Placeholder
import NotFoundPage from './pages/NotFoundPage'; // Placeholder for 404
import Navbar from './components/Layout/Navbar'; // Will create
import Footer from './components/Layout/Footer'; // Will create

// Import protected routes component
import ProtectedRoute from './components/Auth/ProtectedRoute';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-background-DEFAULT text-text-DEFAULT">
      <Navbar />
      <main className="flex-grow p-4 md:p-8"> {/* Main content area with responsive padding */}
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<DashboardPage />} /> {/* Default route after login */}
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/payments" element={<PaymentsPage />} />
            {/* Add other protected routes here */}
          </Route>

          {/* Role-specific protected routes example */}
          <Route element={<ProtectedRoute requiredRoles={['estate_manager']} />}>
              <Route path="/admin/users" element={<div className="text-center text-lg font-semibold">User Management (Admin Only)</div>} />
              {/* Other admin routes */}
          </Route>

          {/* Catch-all for 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;




import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link as RouterLink } from 'react-router-dom';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-8rem)] py-8"> {/* Adjust height considering navbar/footer */}
      <div className="bg-background-paper p-8 rounded-lg shadow-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6 text-primary-dark">Login to Estate Manager</h1>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-text-secondary mb-1">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            />
          </div>
          <button
            type="submit"
            className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
              loading ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
            }`}
            disabled={loading}
          >
            {loading ? 'Logging In...' : 'Sign In'}
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-text-secondary">
          Don't have an account?{' '}
          <RouterLink to="/register" className="font-medium text-primary-DEFAULT hover:text-primary-dark">
            Sign Up
          </RouterLink>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;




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

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const response = await api.get('/properties/public'); // Ensure this backend endpoint is active
        setProperties(response.data);
      } catch (err) {
        console.error('Failed to fetch properties:', err);
        setError('Could not load properties. Please try again later.');
      } finally {
        setPropertiesLoading(false);
      }
    };
    fetchProperties();
  }, []);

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



import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

function ProtectedRoute({ requiredRoles }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-background-DEFAULT">
        <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
        <p className="ml-4 text-lg text-text-secondary">Loading user data...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRoles && !requiredRoles.includes(user.role)) {
    console.warn(`Access Denied: User role "${user.role}" not in required roles [${requiredRoles.join(', ')}]`);
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export default ProtectedRoute;




import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Link as RouterLink } from 'react-router-dom';

function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="max-w-4xl mx-auto my-8 p-6 bg-background-paper rounded-lg shadow-xl">
      <h1 className="text-4xl font-bold text-primary-dark mb-4">
        Welcome to Your Dashboard, {user?.firstName}!
      </h1>
      <p className="text-lg text-text-secondary mb-6">
        Your current role: <strong className="font-semibold text-primary-DEFAULT">{user?.role.replace(/_/g, ' ').toUpperCase()}</strong>
      </p>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold mb-4 text-text-DEFAULT">Quick Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {user?.role === 'estate_manager' && (
            <>
              <DashboardCard title="Manage Users" link="/admin/users" description="Add, edit, or remove estate residents." />
              <DashboardCard title="View Analytics" link="/analytics" description="Monitor levy collections, alerts, and occupancy." />
              <DashboardCard title="Manage Properties" link="/properties/manage" description="Add or update house and utility details." />
            </>
          )}
          {user?.role === 'tenant' && (
            <>
              <DashboardCard title="Report a Fault" link="/maintenance/report" description="Submit issues for your property." />
              <DashboardCard title="View Payments" link="/payments" description="Access your payment history and reminders." />
              <DashboardCard title="Announcements" link="/info/announcements" description="Stay updated with estate news." />
            </>
          )}
          {user?.role === 'landlord' && (
            <>
              <DashboardCard title="My Properties" link="/landlord/properties" description="Manage your owned properties." />
              <DashboardCard title="Payment History" link="/payments" description="Review payments for your properties." />
              <DashboardCard title="New Listing" link="/vendor/list-property" description="Advertise vacant properties." />
            </>
          )}
          {user?.role === 'security_personnel' && (
            <>
              <DashboardCard title="Monitor Alerts" link="/security/alerts" description="Respond to security incidents." />
              <DashboardCard title="Manage Visitors" link="/visitors" description="Track guest entry and exit." />
              <DashboardCard title="Incident Reports" link="/security/reports" description="Review reported suspicious activities." />
            </>
          )}
          {user?.role === 'maintenance_staff' && (
            <>
              <DashboardCard title="My Tasks" link="/maintenance/my-tasks" description="View and update assigned maintenance requests." />
              <DashboardCard title="Submit Report" link="/maintenance/submit-report" description="File reports on completed work." />
            </>
          )}
          {user?.role === 'vendor' && (
            <>
              <DashboardCard title="My Services" link="/vendor/services" description="Manage your craftwork/service listings." />
              <DashboardCard title="Property Listings" link="/vendor/list-property" description="Add or manage properties for rent/sale." />
            </>
          )}
        </div>
      </div>
      <p className="mt-8 text-sm text-center text-text-secondary">
        This is a placeholder dashboard. More features will be added here based on your role.
      </p>
    </div>
  );
}

// Reusable Dashboard Card Component
const DashboardCard = ({ title, description, link }) => (
  <RouterLink to={link} className="block">
    <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:-translate-y-1">
      <h3 className="text-xl font-semibold mb-2 text-primary-DEFAULT">{title}</h3>
      <p className="text-text-secondary text-sm">{description}</p>
    </div>
  </RouterLink>
);


export default DashboardPage;




import React from 'react';

function MapPage() {
  return (
    <div className="max-w-6xl mx-auto my-8 p-6 bg-background-paper rounded-lg shadow-xl text-center">
      <h1 className="text-3xl font-bold text-primary-dark mb-4">Interactive Map</h1>
      <p className="text-lg text-text-secondary mb-6">
        This page will feature the interactive map of the estate with custom overlays for housing and utilities. You'll be able to search, filter, and click on utility markers for status updates.
      </p>
      <div className="mt-8 w-full h-96 bg-gray-200 rounded-md flex justify-center items-center text-gray-500 text-xl font-semibold">
        Map Placeholder
      </div>
    </div>
  );
}

export default MapPage;



import React from 'react';

function PaymentsPage() {
  return (
    <div className="max-w-4xl mx-auto my-8 p-6 bg-background-paper rounded-lg shadow-xl text-center">
      <h1 className="text-3xl font-bold text-primary-dark mb-4">Payment Management</h1>
      <p className="text-lg text-text-secondary mb-6">
        Here, landlords and tenants will be able to view their payment history, access receipts, and see reminders for levies. Integration with Paystack and Flutterwave will be implemented for seamless transactions.
      </p>
      <div className="mt-8 w-full h-64 bg-gray-200 rounded-md flex justify-center items-center text-gray-500 text-xl font-semibold">
        Payment Gateway Integration Here
      </div>
    </div>
  );
}

export default PaymentsPage;



import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] text-center py-8">
      <h1 className="text-7xl font-extrabold text-primary-DEFAULT mb-4">404</h1>
      <h2 className="text-4xl font-bold text-text-DEFAULT mb-4">Page Not Found</h2>
      <p className="text-lg text-text-secondary mb-8 max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <RouterLink
        to="/"
        className="px-6 py-3 bg-primary-DEFAULT text-white text-lg font-semibold rounded-lg shadow-md hover:bg-primary-dark transition-colors duration-300"
      >
        Go to Dashboard
      </RouterLink>
    </div>
  );
}

export default NotFoundPage;



import React, { useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { MenuIcon, XIcon } from '@heroicons/react/outline'; // Install @heroicons/react

function Navbar() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false); // For mobile menu

  const navLinks = [
    { name: 'Dashboard', path: '/dashboard', roles: ['all'] },
    { name: 'Map', path: '/map', roles: ['all'] },
    { name: 'Payments', path: '/payments', roles: ['landlord', 'tenant'] },
    { name: 'Users', path: '/admin/users', roles: ['estate_manager'] },
    // Add more links here based on roles and features
    // { name: 'Alerts', path: '/alerts', roles: ['security_personnel', 'estate_manager'] },
  ];

  return (
    <nav className="bg-primary-dark text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <RouterLink to="/" className="text-2xl font-bold tracking-wide">
              Estate Manager
            </RouterLink>
          </div>
          <div className="hidden md:block"> {/* Desktop navigation */}
            <div className="ml-10 flex items-baseline space-x-4">
              {user ? (
                <>
                  {navLinks.map((link) => {
                    if (link.roles.includes('all') || link.roles.includes(user.role)) {
                      return (
                        <RouterLink
                          key={link.name}
                          to={link.path}
                          className="px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-DEFAULT transition-colors duration-200"
                        >
                          {link.name}
                        </RouterLink>
                      );
                    }
                    return null;
                  })}
                  <button
                    onClick={logout}
                    className="ml-4 px-3 py-2 rounded-md text-sm font-medium bg-secondary-DEFAULT hover:bg-secondary-dark transition-colors duration-200"
                  >
                    Logout ({user.firstName})
                  </button>
                </>
              ) : (
                <>
                  <RouterLink to="/login" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-DEFAULT transition-colors duration-200">
                    Login
                  </RouterLink>
                  <RouterLink to="/register" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-primary-DEFAULT transition-colors duration-200">
                    Register
                  </RouterLink>
                </>
              )}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden"> {/* Mobile menu button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-white hover:bg-primary-DEFAULT focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <XIcon className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <MenuIcon className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu, show/hide based on menu state. */}
      {isOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {user ? (
              <>
                {navLinks.map((link) => {
                  if (link.roles.includes('all') || link.roles.includes(user.role)) {
                    return (
                      <RouterLink
                        key={link.name}
                        to={link.path}
                        className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary-DEFAULT transition-colors duration-200"
                        onClick={() => setIsOpen(false)} // Close menu on click
                      >
                        {link.name}
                      </RouterLink>
                    );
                  }
                  return null;
                })}
                <button
                  onClick={() => { logout(); setIsOpen(false); }}
                  className="block w-full text-left px-3 py-2 rounded-md text-base font-medium bg-secondary-DEFAULT hover:bg-secondary-dark transition-colors duration-200"
                >
                  Logout ({user.firstName})
                </button>
              </>
            ) : (
              <>
                <RouterLink to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary-DEFAULT transition-colors duration-200" onClick={() => setIsOpen(false)}>
                  Login
                </RouterLink>
                <RouterLink to="/register" className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary-DEFAULT transition-colors duration-200" onClick={() => setIsOpen(false)}>
                  Register
                </RouterLink>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

import React from 'react';
import { Link } from 'react-router-dom'; // Using RouterLink for internal navigation

function Footer() {
  return (
    <footer className="bg-primary-dark text-white py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Estate Manager. All rights reserved.
        </p>
        <div className="mt-2 text-sm space-x-4">
          <Link to="/privacy" className="hover:underline">Privacy Policy</Link>
          <Link to="/terms" className="hover:underline">Terms of Service</Link>
          <Link to="/contact" className="hover:underline">Contact Us</Link>
        </div>
        <p className="mt-4 text-xs opacity-80">
          Powered by MERN Stack & Flutter
        </p>
      </div>
    </footer>
  );
}

export default Footer;



const mongoose = require('mongoose');

const PropertySchema = new mongoose.Schema({
  address: {
    type: String,
    required: true,
    unique: true, // Assuming each property has a unique address
  },
  type: { // e.g., 'residential', 'commercial', 'land'
    type: String,
    required: true,
  },
  bedrooms: {
    type: Number,
    required: function() { return this.type === 'residential'; } // Required only for residential
  },
  bathrooms: {
    type: Number,
    required: function() { return this.type === 'residential'; } // Required only for residential
  },
  squareFootage: {
    type: Number,
    required: true,
  },
  currentTenant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null, // Null if vacant
  },
  // Geo-spatial data for map
  latitude: {
    type: Number,
    required: true,
  },
  longitude: {
    type: Number,
    required: true,
  },
  // Additional fields as needed for a property
  status: { // E.g., 'occupied', 'vacant', 'under_maintenance'
    type: String,
    enum: ['occupied', 'vacant', 'under_maintenance'],
    default: 'vacant',
  },
  description: String,
  rentalPrice: Number,
  purchasePrice: Number,
  images: [String], // Array of image URLs
  amenities: [String], // e.g., 'swimming_pool', 'gym', 'parking'
  landlord: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Property', PropertySchema);




const express = require('express');
const router = express.Router();
const propertyController = require('../controllers/propertyController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public route to get all properties (useful for map display without auth)
router.get('/public', propertyController.getAllPropertiesPublic);

// Protected routes (you'd have these already)
router.post('/', protect, authorize(['estate_manager', 'landlord']), propertyController.createProperty);
router.get('/', protect, propertyController.getAllProperties); // This can be adapted for filtered view
router.get('/:id', protect, propertyController.getPropertyById);
router.put('/:id', protect, authorize(['estate_manager', 'landlord']), propertyController.updateProperty);
router.delete('/:id', protect, authorize(['estate_manager', 'landlord']), propertyController.deleteProperty);

module.exports = router;



const Property = require('../models/Property');
const User = require('../models/User'); // Assuming User model is needed for tenant info if populated

// @desc    Get all properties for public map view
// @route   GET /api/properties/public
// @access  Public
exports.getAllPropertiesPublic = async (req, res) => {
  try {
    const properties = await Property.find({}).select('address type latitude longitude status rentalPrice purchasePrice'); // Select only necessary fields
    res.json(properties);
  } catch (error) {
    console.error('Error fetching public properties:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ... (other existing controller methods for properties) ...

// @desc    Get all properties (protected, possibly with filters for admin/landlord)
// @route   GET /api/properties
// @access  Private
exports.getAllProperties = async (req, res) => {
  try {
    let query = {};

    // Example: Filter by landlord (if a landlord is querying their properties)
    if (req.user.role === 'landlord') {
      query.landlord = req.user.id;
    }
    // Example: Filter by type, status from query params
    if (req.query.type) {
      query.type = req.query.type;
    }
    if (req.query.status) {
      query.status = req.query.status;
    }

    const properties = await Property.find(query)
      .populate('currentTenant', 'firstName lastName email')
      .populate('landlord', 'firstName lastName email');
    res.json(properties);
  } catch (error) {
    console.error('Error fetching all properties:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// ... (other controller methods) ...




const mongoose = require('mongoose');

const UtilityPointSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  type: { // e.g., 'water_pump', 'transformer', 'security_camera', 'waste_disposal'
    type: String,
    required: true,
  },
  latitude: {
    type: Number,
    required: true,
  },
  longitude: {
    type: Number,
    required: true,
  },
  status: { // e.g., 'operational', 'under_maintenance', 'faulty'
    type: String,
    enum: ['operational', 'under_maintenance', 'faulty'],
    default: 'operational',
  },
  description: String,
  lastMaintenance: Date,
  assignedTo: { // e.g., maintenance staff
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('UtilityPoint', UtilityPointSchema);


const express = require('express');
const router = express.Router();
const utilityController = require('../controllers/utilityController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public route to get all utility points for map display
router.get('/public', utilityController.getAllUtilityPointsPublic);

// Protected routes for managing utility points (e.g., for estate managers)
router.post('/', protect, authorize(['estate_manager', 'maintenance_staff']), utilityController.createUtilityPoint);
router.get('/:id', protect, utilityController.getUtilityPointById);
router.put('/:id', protect, authorize(['estate_manager', 'maintenance_staff']), utilityController.updateUtilityPoint);
router.delete('/:id', protect, authorize(['estate_manager']), utilityController.deleteUtilityPoint);

module.exports = router;


const UtilityPoint = require('../models/UtilityPoint');

// @desc    Get all utility points for public map view
// @route   GET /api/utilities/public
// @access  Public
exports.getAllUtilityPointsPublic = async (req, res) => {
  try {
    const utilityPoints = await UtilityPoint.find({}).select('name type latitude longitude status');
    res.json(utilityPoints);
  } catch (error) {
    console.error('Error fetching public utility points:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Create a new utility point
// @route   POST /api/utilities
// @access  Private (estate_manager, maintenance_staff)
exports.createUtilityPoint = async (req, res) => {
  const { name, type, latitude, longitude, status, description, lastMaintenance, assignedTo } = req.body;

  try {
    const newUtilityPoint = new UtilityPoint({
      name,
      type,
      latitude,
      longitude,
      status,
      description,
      lastMaintenance,
      assignedTo,
    });
    const utilityPoint = await newUtilityPoint.save();
    res.status(201).json(utilityPoint);
  } catch (error) {
    console.error('Error creating utility point:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get utility point by ID
// @route   GET /api/utilities/:id
// @access  Private
exports.getUtilityPointById = async (req, res) => {
  try {
    const utilityPoint = await UtilityPoint.findById(req.params.id);
    if (!utilityPoint) {
      return res.status(404).json({ message: 'Utility point not found' });
    }
    res.json(utilityPoint);
  } catch (error) {
    console.error('Error fetching utility point by ID:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update utility point
// @route   PUT /api/utilities/:id
// @access  Private (estate_manager, maintenance_staff)
exports.updateUtilityPoint = async (req, res) => {
  const { name, type, latitude, longitude, status, description, lastMaintenance, assignedTo } = req.body;

  try {
    let utilityPoint = await UtilityPoint.findById(req.params.id);
    if (!utilityPoint) {
      return res.status(404).json({ message: 'Utility point not found' });
    }

    utilityPoint.name = name || utilityPoint.name;
    utilityPoint.type = type || utilityPoint.type;
    utilityPoint.latitude = latitude !== undefined ? latitude : utilityPoint.latitude;
    utilityPoint.longitude = longitude !== undefined ? longitude : utilityPoint.longitude;
    utilityPoint.status = status || utilityPoint.status;
    utilityPoint.description = description || utilityPoint.description;
    utilityPoint.lastMaintenance = lastMaintenance || utilityPoint.lastMaintenance;
    utilityPoint.assignedTo = assignedTo || utilityPoint.assignedTo;
    utilityPoint.updatedAt = Date.now();

    await utilityPoint.save();
    res.json(utilityPoint);
  } catch (error) {
    console.error('Error updating utility point:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete utility point
// @route   DELETE /api/utilities/:id
// @access  Private (estate_manager)
exports.deleteUtilityPoint = async (req, res) => {
  try {
    const utilityPoint = await UtilityPoint.findById(req.params.id);
    if (!utilityPoint) {
      return res.status(404).json({ message: 'Utility point not found' });
    }

    await UtilityPoint.deleteOne({ _id: req.params.id }); // Using deleteOne for Mongoose 6+
    res.json({ message: 'Utility point removed' });
  } catch (error) {
    console.error('Error deleting utility point:', error);
    res.status(500).json({ message: 'Server error' });
  }
};



// ... (existing imports)
const propertyRoutes = require('./routes/propertyRoutes');
const utilityRoutes = require('./routes/utilityRoutes'); // <-- Add this

// ... (existing middleware and database connection)

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/users', userRoutes);
app.use('/api/utilities', utilityRoutes); // <-- Add this



cd client
npm install react-leaflet leaflet


import L from 'leaflet';
// You can use actual image assets if you have them in src/assets/icons/
// import houseIcon from '../assets/icons/house.png';
// import waterIcon from '../assets/icons/water.png';
// import electricityIcon from '../assets/icons/electricity.png';

// Fallback to default Leaflet icons, but handle the broken image issue
// This is a common fix for react-leaflet + Webpack issues with default markers
delete L.Icon.Default.prototype._get  _iconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});


// Example of custom icon (you'd repeat this for different types)
const createCustomIcon = (iconUrl, iconSize = [32, 32], iconAnchor = [16, 32], popupAnchor = [0, -32]) => {
  return new L.Icon({
    iconUrl,
    iconSize,
    iconAnchor,
    popupAnchor,
  });
};

// You can create specific icons for different property types or utility types
export const houseMarkerIcon = createCustomIcon(
  'https://cdn-icons-png.flaticon.com/512/25/25694.png', // Placeholder house icon from Flaticon (find better ones for production)
  [38, 38], // size of the icon
  [19, 38], // point of the icon which will correspond to marker's location
  [0, -38] // point from which the popup should open relative to the iconAnchor
);

export const waterUtilityIcon = createCustomIcon(
    'https://cdn-icons-png.flaticon.com/512/1000/1000676.png', // Water drop icon
    [32, 32],
    [16, 32],
    [0, -32]
);

export const electricityUtilityIcon = createCustomIcon(
    'https://cdn-icons-png.flaticon.com/512/827/827725.png', // Electricity bolt icon
    [32, 32],
    [16, 32],
    [0, -32]
);

// Add more icons as needed for different types of properties/utilities
// e.g., 'commercialPropertyIcon', 'vacantPropertyIcon', 'securityCameraIcon', etc.





import React, { useState, useEffect, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css'; // Import Leaflet CSS
import api from '../../services/api';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons'; // Import custom icons

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6; // Adjust zoom level for Nigeria view

// Custom hook to handle map clicks for adding new markers (for admin/manager)
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [filteredUtilityPoints, setFilteredUtilityPoints] = useState([]);
  const [newMarkerPos, setNewMarkerPos] = useState(null); // For adding new points
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property'); // 'property' or 'utility'
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '',
  });

  const mapRef = useRef(); // To access map instance for flyTo

  useEffect(() => {
    const fetchMapData = async () => {
      setLoading(true);
      setError('');
      try {
        const [propertiesRes, utilityRes] = await Promise.all([
          api.get('/properties/public'),
          api.get('/api/utilities/public'), // Ensure your backend has this route
        ]);
        setProperties(propertiesRes.data);
        setFilteredProperties(propertiesRes.data);
        setUtilityPoints(utilityRes.data);
        setFilteredUtilityPoints(utilityRes.data);
      } catch (err) {
        console.error('Failed to fetch map data:', err);
        setError('Failed to load map data. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchMapData();
  }, []);

  // Filter logic for search
  useEffect(() => {
    if (!searchQuery) {
      setFilteredProperties(properties);
      setFilteredUtilityPoints(utilityPoints);
      return;
    }

    const lowerCaseQuery = searchQuery.toLowerCase();

    const newFilteredProperties = properties.filter(p =>
      p.address.toLowerCase().includes(lowerCaseQuery) ||
      p.type.toLowerCase().includes(lowerCaseQuery) ||
      p.status.toLowerCase().includes(lowerCaseQuery)
    );
    setFilteredProperties(newFilteredProperties);

    const newFilteredUtilityPoints = utilityPoints.filter(u =>
      u.name.toLowerCase().includes(lowerCaseQuery) ||
      u.type.toLowerCase().includes(lowerCaseQuery) ||
      u.status.toLowerCase().includes(lowerCaseQuery)
    );
    setFilteredUtilityPoints(newFilteredUtilityPoints);

    // If only one result, fly to it
    if (newFilteredProperties.length === 1 && newFilteredUtilityPoints.length === 0) {
      const { latitude, longitude } = newFilteredProperties[0];
      if (mapRef.current) {
        mapRef.current.flyTo([latitude, longitude], 15); // Zoom to 15
      }
    } else if (newFilteredUtilityPoints.length === 1 && newFilteredProperties.length === 0) {
      const { latitude, longitude } = newFilteredUtilityPoints[0];
      if (mapRef.current) {
        mapRef.current.flyTo([latitude, longitude], 15); // Zoom to 15
      }
    }

  }, [searchQuery, properties, utilityPoints]);

  const handleMapClick = (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setShowAddForm(true);
  };

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: parseInt(addFormData.bedrooms),
          bathrooms: parseInt(addFormData.bathrooms),
          squareFootage: parseInt(addFormData.squareFootage),
          rentalPrice: parseFloat(addFormData.rentalPrice),
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant', // Default status for new property
        };
        await api.post('/properties', propertyData); // Ensure this is a protected route in backend and user has access
      } else { // utility
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'operational', // Default status for new utility
        };
        await api.post('/api/utilities', utilityData); // Ensure this is a protected route in backend and user has access
      }
      // Re-fetch data to update map
      const [propertiesRes, utilityRes] = await Promise.all([
        api.get('/properties/public'),
        api.get('/api/utilities/public'),
      ]);
      setProperties(propertiesRes.data);
      setFilteredProperties(propertiesRes.data);
      setUtilityPoints(utilityRes.data);
      setFilteredUtilityPoints(utilityRes.data);

      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '' });
    } catch (err) {
      console.error('Failed to add new point:', err);
      setError('Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };


  // Example GeoJSON for a hypothetical estate boundary (replace with real data if available)
  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          // This is a dummy polygon. Replace with your actual estate boundaries.
          // Coordinates are [longitude, latitude] for GeoJSON
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8"> {/* Adjust height considering navbar/footer */}
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        {/* Search Bar and Add Button */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {/* Example of adding a new item button (for authorized users) */}
          <button
            onClick={() => {
              setNewMarkerPos(null); // Clear existing marker if any
              setShowAddForm(!showAddForm); // Toggle form visibility
              setAddFormType('property'); // Default to adding property
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
        </div>

        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '' }); // Reset form
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Click on the map to select Latitude and Longitude for the new item.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div>
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef} // Assign ref to map container
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* GeoJSON layer for estate boundary (if you have actual data) */}
              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6', // primary-DEFAULT
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa', // primary-light
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Properties Markers */}
              {filteredProperties.map((property) => (
                <Marker
                  key={property._id}
                  position={[property.latitude, property.longitude]}
                  icon={houseMarkerIcon} // Use your custom icon
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                    <div className="text-sm text-text-secondary">
                      <p>Type: <span className="capitalize">{property.type}</span></p>
                      <p>Status: <span className="capitalize">{property.status.replace(/_/g, ' ')}</span></p>
                      {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                      {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                      {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                      {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                      <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* Utility Points Markers */}
              {filteredUtilityPoints.map((utility) => (
                <Marker
                  key={utility._id}
                  position={[utility.latitude, utility.longitude]}
                  icon={
                    utility.type === 'water_pump' ? waterUtilityIcon :
                    utility.type === 'transformer' ? electricityUtilityIcon :
                    // Add more conditions for different utility icons
                    L.Icon.Default // Fallback to default if no specific icon
                  }
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                    <div className="text-sm text-text-secondary">
                      <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                      <p>Status: <span className="capitalize">{utility.status.replace(/_/g, ' ')}</span></p>
                      {utility.description && <p>Description: {utility.description}</p>}
                      {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                      {/* Link to utility details or maintenance log */}
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* Marker for new item selection */}
              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png', // Temporary red pin
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {/* Allows adding a marker on click (only if form is open) */}
              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;



REACT_APP_OPENCAGE_API_KEY=YOUR_OPENCAGE_API_KEY_HERE


import axios from 'axios';

const OPENCAGE_API_KEY = process.env.REACT_APP_OPENCAGE_API_KEY;
const OPENCAGE_BASE_URL = 'https://api.opencagedata.com/geocode/v1/json';

const geocode = async (address) => {
  if (!OPENCAGE_API_KEY) {
    console.error('OpenCage API key is not set in environment variables.');
    throw new Error('Geocoding service not configured.');
  }

  // Add 'Nigeria' to the query to bias results towards the country
  const query = `${address}, Nigeria`;

  try {
    const response = await axios.get(OPENCAGE_BASE_URL, {
      params: {
        q: query,
        key: OPENCAGE_API_KEY,
        language: 'en',
        pretty: 1,
        no_annotations: 1, // Exclude extra metadata for cleaner response
      },
    });

    if (response.data && response.data.results.length > 0) {
      const firstResult = response.data.results[0];
      return {
        latitude: firstResult.geometry.lat,
        longitude: firstResult.geometry.lng,
        formattedAddress: firstResult.formatted,
      };
    } else {
      throw new Error('No results found for the given address.');
    }
  } catch (error) {
    console.error('Geocoding error:', error.response ? error.response.data : error.message);
    throw new Error(`Geocoding failed: ${error.response?.data?.status?.message || error.message}`);
  }
};

const reverseGeocode = async (latitude, longitude) => {
  if (!OPENCAGE_API_KEY) {
    console.error('OpenCage API key is not set in environment variables.');
    throw new Error('Geocoding service not configured.');
  }

  try {
    const response = await axios.get(OPENCAGE_BASE_URL, {
      params: {
        q: `${latitude}+${longitude}`,
        key: OPENCAGE_API_KEY,
        language: 'en',
        pretty: 1,
        no_annotations: 1,
      },
    });

    if (response.data && response.data.results.length > 0) {
      const firstResult = response.data.results[0];
      return {
        formattedAddress: firstResult.formatted,
        components: firstResult.components, // Detailed address components
      };
    } else {
      throw new Error('No address found for these coordinates.');
    }
  } catch (error) {
    console.error('Reverse geocoding error:', error.response ? error.response.data : error.message);
    throw new Error(`Reverse geocoding failed: ${error.response?.data?.status?.message || error.message}`);
  }
};

export { geocode, reverseGeocode };



import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding'; // Import geocoding service
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom'; // Assuming you have a /properties/:id route for details

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [filteredUtilityPoints, setFilteredUtilityPoints] = useState([]);

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  const mapRef = useRef();

  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      // Fetch properties
      const propertiesRes = await api.get('/properties/public');
      setProperties(propertiesRes.data);
      setFilteredProperties(propertiesRes.data);

      // Fetch utility points (ensure this endpoint exists and is public)
      // Note: '/api/utilities/public' was added in the previous step
      const utilityRes = await api.get('/api/utilities/public');
      setUtilityPoints(utilityRes.data);
      setFilteredUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []); // Empty dependency array means this function is created once

  useEffect(() => {
    fetchMapData();
  }, [fetchMapData]); // Run once on component mount

  // Filter logic for search
  useEffect(() => {
    if (!searchQuery) {
      setFilteredProperties(properties);
      setFilteredUtilityPoints(utilityPoints);
      return;
    }

    const lowerCaseQuery = searchQuery.toLowerCase();

    const newFilteredProperties = properties.filter(p =>
      p.address.toLowerCase().includes(lowerCaseQuery) ||
      p.type.toLowerCase().includes(lowerCaseQuery) ||
      p.status.toLowerCase().includes(lowerCaseQuery)
    );
    setFilteredProperties(newFilteredProperties);

    const newFilteredUtilityPoints = utilityPoints.filter(u =>
      u.name.toLowerCase().includes(lowerCaseQuery) ||
      u.type.toLowerCase().includes(lowerCaseQuery) ||
      u.status.toLowerCase().includes(lowerCaseQuery)
    );
    setFilteredUtilityPoints(newFilteredUtilityPoints);

    // If only one result, fly to it
    if ((newFilteredProperties.length === 1 && newFilteredUtilityPoints.length === 0) ||
        (newFilteredUtilityPoints.length === 1 && newFilteredProperties.length === 0)) {
      const target = newFilteredProperties.length === 1 ? newFilteredProperties[0] : newFilteredUtilityPoints[0];
      if (mapRef.current && target.latitude && target.longitude) {
        mapRef.current.flyTo([target.latitude, target.longitude], 15, { duration: 1 }); // Zoom to 15
      }
    }
  }, [searchQuery, properties, utilityPoints]);

  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // New function to geocode an address entered in the form
  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
        // formattedAddress: result.formattedAddress // Can update address if needed
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], 15);
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null); // Clear marker if geocoding fails
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined, // Make optional
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined, // Make optional
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined, // Make optional
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined, // Make optional
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant', // Default status for new property
        };
        // Add a check for required fields based on property type if needed
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else { // utility
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'operational', // Default status for new utility
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData(); // Re-fetch all data to update map
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '' });
      setError(''); // Clear any previous error on success
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  // Example GeoJSON for a hypothetical estate boundary (replace with real data if available)
  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError}</span>
          </div>
        )}

        {/* Search Bar and Add Button */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null); // Clear existing marker if any
              setShowAddForm(!showAddForm); // Toggle form visibility
              setAddFormType('property'); // Default to adding property
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '' }); // Reset form
              setGeocodingError(''); // Clear geocoding error
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
        </div>

        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '' });
                  setGeocodingError(''); // Clear geocoding error
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {filteredProperties.map((property) => (
                <Marker
                  key={property._id}
                  position={[property.latitude, property.longitude]}
                  icon={houseMarkerIcon}
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                    <div className="text-sm text-text-secondary">
                      <p>Type: <span className="capitalize">{property.type}</span></p>
                      <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                      {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                      {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                      {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                      {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                      {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                      {/* You'll need to create a /properties/:id page later */}
                      <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {filteredUtilityPoints.map((utility) => (
                <Marker
                  key={utility._id}
                  position={[utility.latitude, utility.longitude]}
                  icon={
                    utility.type === 'water_pump' ? waterUtilityIcon :
                    utility.type === 'transformer' ? electricityUtilityIcon :
                    L.Icon.Default
                  }
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                    <div className="text-sm text-text-secondary">
                      <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                      <p>Status: <span className="capitalize">{utility.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                      {utility.description && <p>Description: {utility.description}</p>}
                      {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                    </div>
                  </Popup>
                </Marker>
              ))}

              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;



cd client
npm install react-leaflet-markercluster


@tailwind base;
@tailwind components;
@tailwind utilities;

/* Leaflet and Marker Cluster CSS */
@import '~leaflet/dist/leaflet.css';
@import '~react-leaflet-markercluster/dist/styles.min.css'; /* Add this line */

/* Optional: Add custom global styles or fallback fonts */
body {
  font-family: 'Roboto', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: theme('colors.background.DEFAULT'); /* Use Tailwind config color */
  color: theme('colors.text.DEFAULT'); /* Use Tailwind config color */
}

/* Ensure full height for layout */
#root {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}


import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster'; // Import MarkerClusterGroup

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15; // Zoom level when flying to a single item

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all'); // 'all', 'residential', 'commercial', etc.
  const [selectedUtilityType, setSelectedUtilityType] = useState('all'); // 'all', 'water_pump', 'transformer', etc.

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  const mapRef = useRef();

  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const propertiesRes = await api.get('/properties/public');
      setProperties(propertiesRes.data);

      const utilityRes = await api.get('/api/utilities/public');
      setUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMapData();
  }, [fetchMapData]);

  // Derived state for filtered items based on search and layer control
  const filteredMapItems = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();

    const propertiesToShow = showProperties
      ? properties.filter(p => {
          const matchesQuery = !searchQuery ||
            p.address.toLowerCase().includes(lowerCaseQuery) ||
            p.type.toLowerCase().includes(lowerCaseQuery) ||
            p.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedPropertyType === 'all' || p.type === selectedPropertyType;
          return matchesQuery && matchesType;
        })
      : [];

    const utilitiesToShow = showUtilities
      ? utilityPoints.filter(u => {
          const matchesQuery = !searchQuery ||
            u.name.toLowerCase().includes(lowerCaseQuery) ||
            u.type.toLowerCase().includes(lowerCaseQuery) ||
            u.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedUtilityType === 'all' || u.type === selectedUtilityType;
          return matchesQuery && matchesType;
        })
      : [];

    return { properties: propertiesToShow, utilities: utilitiesToShow };
  }, [searchQuery, properties, utilityPoints, showProperties, showUtilities, selectedPropertyType, selectedUtilityType]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'operational',
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData();
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type));
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type));
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError}</span>
          </div>
        )}

        {/* Search Bar and Add Button */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '' });
              setGeocodingError('');
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className="capitalize">{utility.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;



cd server
npm install socket.io


const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const propertyRoutes = require('./routes/propertyRoutes');
const userRoutes = require('./routes/userRoutes');
const utilityRoutes = require('./routes/utilityRoutes');
const errorHandler = require('./middleware/errorMiddleware');
const cors = require('cors');
const http = require('http'); // Import http module
const { Server } = require('socket.io'); // Import Server from socket.io

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// CORS setup (adjust as needed for production)
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:3000', // Allow your frontend to connect
    credentials: true,
}));

// Body parser middleware
app.use(express.json());

// Mount API routes
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/users', userRoutes);
app.use('/api/utilities', utilityRoutes);

// Error handling middleware (should be last)
app.use(errorHandler);

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
    cors: {
        origin: process.env.CLIENT_URL || 'http://localhost:3000',
        methods: ["GET", "POST"],
        credentials: true
    }
});

// Make io accessible globally or pass it to controllers
// A common pattern is to attach it to the req object or export it.
// For simplicity in this example, we'll export it and import in controller.
let socketIoInstance;
io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);
    socketIoInstance = io; // Store the instance when a client connects

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Export the Socket.IO instance so it can be used in controllers
module.exports = { app, io }; // Export both app and io



import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { io } from 'socket.io-client'; // Import socket.io-client

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15;

// Socket.IO server URL (your backend URL)
const SOCKET_SERVER_URL = process.env.NODE_ENV === 'production'
  ? window.location.origin // In production, assume same origin
  : 'http://localhost:5000'; // Development backend URL

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]); // This will be updated in real-time
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedUtilityType, setSelectedUtilityType] = useState('all');

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  const mapRef = useRef();

  // Fetch initial map data
  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const propertiesRes = await api.get('/properties/public');
      setProperties(propertiesRes.data);

      const utilityRes = await api.get('/api/utilities/public');
      setUtilityPoints(utilityRes.data); // Initial fetch
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMapData();

    // Setup WebSocket connection
    const socket = io(SOCKET_SERVER_URL);

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('utilityStatusUpdate', (updatedUtility) => {
      console.log('Received real-time utility update:', updatedUtility);
      setUtilityPoints(prevUtilityPoints =>
        prevUtilityPoints.map(point =>
          point._id === updatedUtility._id ? { ...point, status: updatedUtility.status } : point
        )
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.disconnect();
    };
  }, [fetchMapData]); // Dependency on fetchMapData to re-run if it changes (though useCallback makes it stable)

  // Derived state for filtered items based on search and layer control
  const filteredMapItems = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();

    const propertiesToShow = showProperties
      ? properties.filter(p => {
          const matchesQuery = !searchQuery ||
            p.address.toLowerCase().includes(lowerCaseQuery) ||
            p.type.toLowerCase().includes(lowerCaseQuery) ||
            p.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedPropertyType === 'all' || p.type === selectedPropertyType;
          return matchesQuery && matchesType;
        })
      : [];

    const utilitiesToShow = showUtilities
      ? utilityPoints.filter(u => {
          const matchesQuery = !searchQuery ||
            u.name.toLowerCase().includes(lowerCaseQuery) ||
            u.type.toLowerCase().includes(lowerCaseQuery) ||
            u.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedUtilityType === 'all' || u.type === selectedUtilityType;
          return matchesQuery && matchesType;
        })
      : [];

    return { properties: propertiesToShow, utilities: utilitiesToShow };
  }, [searchQuery, properties, utilityPoints, showProperties, showUtilities, selectedPropertyType, selectedUtilityType]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'operational',
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData(); // Re-fetch all data to update map
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type));
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type));
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError}</span>
          </div>
        )}

        {/* Search Bar and Add Button */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '' });
              setGeocodingError('');
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   {/* Add status selection for utility points if you want to manually set initial status */}
                  <div className="md:col-span-2">
                    <label htmlFor="utilityStatus" className="block text-sm font-medium text-text-secondary mb-1">Status</label>
                    <select
                      name="status"
                      value={addFormData.status}
                      onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    >
                      <option value="operational">Operational</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="faulty">Faulty</option>
                    </select>
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        // You could add dynamic icon changes based on status here
                        // For example, a red icon for 'faulty'
                        utility.status === 'faulty' ? L.icon({
                            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1000/1000676.png', // Example: Red water drop
                            iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32],
                            className: 'filter brightness-75 hue-rotate-180 saturate-150' // Tailwind class for red tint
                        }) :
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className="capitalize font-bold ${utility.status === 'faulty' ? 'text-red-600' : utility.status === 'under_maintenance' ? 'text-orange-500' : 'text-green-600'}">
                            {utility.status?.replace(/_/g, ' ') || 'N/A'}
                          </span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;




// server/routes/mapRoutes.js
const express = require('express');
const router = express.Router();
const { findDirections } = require('../controllers/mapController'); // We'll create this controller
const { protect, authorize } = require('../middleware/authMiddleware'); // Assuming you want to protect this route

// Route to get directions
router.post('/directions', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), findDirections);

module.exports = router;



// ... (existing imports) ...
const mapRoutes = require('./routes/mapRoutes'); // Import new map routes

// ... (existing app.use for other routes) ...

// Mount new map API routes
app.use('/api/map', mapRoutes); // Add this line

// ... (rest of the server.js) ...


import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext'; // Assuming you have an AuthContext for user token

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15;

// Socket.IO server URL (your backend URL)
const SOCKET_SERVER_URL = process.env.NODE_ENV === 'production'
  ? window.location.origin
  : 'http://localhost:5000';

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const { user } = useAuth(); // Get user from AuthContext for token
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedUtilityType, setSelectedUtilityType] = useState('all');

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational', // Default status for utility
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  // States for Directions/Routing
  const [showDirectionsForm, setShowDirectionsForm] = useState(false);
  const [directionsOrigin, setDirectionsOrigin] = useState('');
  const [directionsDestination, setDirectionsDestination] = useState('');
  const [directionsTravelMode, setDirectionsTravelMode] = useState('driving'); // Default travel mode
  const [directionsResult, setDirectionsResult] = useState(null); // Stores the route data from API
  const [directionsError, setDirectionsError] = useState('');
  const [directionsLoading, setDirectionsLoading] = useState(false);

  const mapRef = useRef();

  // Fetch initial map data
  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const propertiesRes = await api.get('/properties/public');
      setProperties(propertiesRes.data);

      const utilityRes = await api.get('/api/utilities/public');
      setUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMapData();

    // Setup WebSocket connection
    const socket = io(SOCKET_SERVER_URL);

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('utilityStatusUpdate', (updatedUtility) => {
      console.log('Received real-time utility update:', updatedUtility);
      setUtilityPoints(prevUtilityPoints =>
        prevUtilityPoints.map(point =>
          point._id === updatedUtility._id ? { ...point, status: updatedUtility.status } : point
        )
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.disconnect();
    };
  }, [fetchMapData]);

  // Derived state for filtered items based on search and layer control
  const filteredMapItems = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();

    const propertiesToShow = showProperties
      ? properties.filter(p => {
          const matchesQuery = !searchQuery ||
            p.address.toLowerCase().includes(lowerCaseQuery) ||
            p.type.toLowerCase().includes(lowerCaseQuery) ||
            p.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedPropertyType === 'all' || p.type === selectedPropertyType;
          return matchesQuery && matchesType;
        })
      : [];

    const utilitiesToShow = showUtilities
      ? utilityPoints.filter(u => {
          const matchesQuery = !searchQuery ||
            u.name.toLowerCase().includes(lowerCaseQuery) ||
            u.type.toLowerCase().includes(lowerCaseQuery) ||
            u.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedUtilityType === 'all' || u.type === selectedUtilityType;
          return matchesQuery && matchesType;
        })
      : [];

    return { properties: propertiesToShow, utilities: utilitiesToShow };
  }, [searchQuery, properties, utilityPoints, showProperties, showUtilities, selectedPropertyType, selectedUtilityType]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: addFormData.status, // Use status from form
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData(); // Re-fetch all data to update map
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type));
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type));
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  // Handle Directions Submission
  const handleGetDirections = async (e) => {
    e.preventDefault();
    setDirectionsLoading(true);
    setDirectionsError('');
    setDirectionsResult(null); // Clear previous results

    if (!directionsDestination) {
      setDirectionsError('Destination is required for directions.');
      setDirectionsLoading(false);
      return;
    }

    try {
      // Pass the user's token for authorization
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/directions', {
        origin: directionsOrigin || 'MY_LOCATION', // Use 'MY_LOCATION' if origin is empty
        destination: directionsDestination,
        travelMode: directionsTravelMode,
      }, config);

      setDirectionsResult(response.data);
      // If a route is found, try to fit the map to the route bounds (more advanced, but good to keep in mind)
      // For now, we'll just show the route link. The API returns a mapUrl.
      if (response.data.mapUrl && mapRef.current) {
        // You could parse the GeoJSON from the route if the API provided it
        // For now, we'll just open the URL in a new tab for full navigation experience
        // window.open(response.data.mapUrl, '_blank'); // Or display it directly on the map if possible
      }

    } catch (err) {
      console.error('Error getting directions:', err.response?.data?.message || err.message);
      setDirectionsError(err.response?.data?.message || err.message || 'Failed to get directions. Please check inputs.');
    } finally {
      setDirectionsLoading(false);
    }
  };

  // Function to render the route on the map using GeoJSON (if available from API)
  // The maps_navigation tool returns a mapUrl, not GeoJSON directly.
  // To draw the route, you'd typically use a Directions API that returns polyline data.
  // For simplicity, we'll just display the Google Maps URL provided by the tool.
  const renderRouteOnMap = useMemo(() => {
    if (!directionsResult || !directionsResult.routes || directionsResult.routes.length === 0) {
      return null;
    }

    // The maps_navigation tool provides a mapUrl, which is the easiest way to display the route.
    // If you wanted to draw it directly on Leaflet, you'd need a Directions API that returns a polyline.
    // For now, we'll indicate that the route link is available.
    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Route Summary</h3>
        {directionsResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Distance:</strong> {route.distance}</p>
            <p><strong>Duration:</strong> {route.duration}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Google Maps</a></p>
          </div>
        ))}
      </div>
    );
  }, [directionsResult]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError || directionsError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError || directionsError}</span>
          </div>
        )}

        {/* Search Bar and Add Button */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
              setGeocodingError('');
              // Hide directions form if showing add form
              setShowDirectionsForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
          <button
            onClick={() => {
              setShowDirectionsForm(!showDirectionsForm);
              setDirectionsError('');
              setDirectionsResult(null);
              // Hide add form if showing directions form
              setShowAddForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300 shadow"
          >
            {showDirectionsForm ? 'Cancel Directions' : 'Get Directions'}
          </button>
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   {/* Add status selection for utility points if you want to manually set initial status */}
                  <div className="md:col-span-2">
                    <label htmlFor="utilityStatus" className="block text-sm font-medium text-text-secondary mb-1">Status</label>
                    <select
                      name="status"
                      value={addFormData.status}
                      onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    >
                      <option value="operational">Operational</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="faulty">Faulty</option>
                    </select>
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Directions Form (Conditional) */}
        {showDirectionsForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Get Directions</h3>
            <form onSubmit={handleGetDirections} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="directionsOrigin" className="block text-sm font-medium text-text-secondary mb-1">Origin (e.g., "MY_LOCATION", "Estate Gate", or an address)</label>
                <input type="text" id="directionsOrigin" value={directionsOrigin} onChange={(e) => setDirectionsOrigin(e.target.value)}
                  placeholder="e.g., MY_LOCATION"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="directionsDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Plot 15B", "Water Pump A", or an address)</label>
                <input type="text" id="directionsDestination" required value={directionsDestination} onChange={(e) => setDirectionsDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="travelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="travelMode" value={directionsTravelMode} onChange={(e) => setDirectionsTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    directionsLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600'
                  }`}
                  disabled={directionsLoading}
                >
                  {directionsLoading ? 'Getting Directions...' : 'Get Directions'}
                </button>
              </div>
            </form>
          </div>
        )}


        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200 relative"> {/* Added relative for positioning renderRouteOnMap */}
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        // You could add dynamic icon changes based on status here
                        // For example, a red icon for 'faulty'
                        utility.status === 'faulty' ? L.icon({
                            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1000/1000676.png', // Example: Red water drop
                            iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32],
                            className: 'filter brightness-75 hue-rotate-180 saturate-150' // Tailwind class for red tint
                        }) :
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className={`capitalize font-bold ${utility.status === 'faulty' ? 'text-red-600' : utility.status === 'under_maintenance' ? 'text-orange-500' : 'text-green-600'}`}>
                            {utility.status?.replace(/_/g, ' ') || 'N/A'}
                          </span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
            {renderRouteOnMap} {/* Display route summary on top of the map */}
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;



// server/routes/mapRoutes.js
const express = require('express');
const router = express.Router();
const { findDirections, startNavigation } = require('../controllers/mapController'); // Import new controller function
const { protect, authorize } = require('../middleware/authMiddleware');

// Route to get directions
router.post('/directions', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), findDirections);

// Route to start navigation
router.post('/navigate', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), startNavigation); // Add this line

module.exports = router;



// server/controllers/mapController.js
const maps_navigation = require('@googlemaps/maps-navigation');

// ... (existing findDirections export) ...

// @desc    Start navigation to a destination
// @route   POST /api/map/navigate
// @access  Private (estate_manager, maintenance_staff, resident)
exports.startNavigation = async (req, res, next) => {
  const { destination, travelMode, waypoints, avoid } = req.body;

  if (!destination) {
    return res.status(400).json({ message: 'Destination is required to start navigation.' });
  }

  try {
    // Call the maps_navigation tool's navigate function
    const navigationSummary = await maps_navigation.navigate({
      destination,
      travel_mode: travelMode ? maps_navigation.TravelMode[travelMode.toUpperCase()] : maps_navigation.TravelMode.DRIVING, // Default to DRIVING
      waypoints,
      avoid: avoid ? avoid.map(a => maps_navigation.Avoid[a.toUpperCase()]) : undefined,
    });

    if (typeof navigationSummary === 'string' && navigationSummary.includes('Error')) {
      // Handle tool errors (e.g., "No routes found")
      return res.status(400).json({ message: navigationSummary });
    }

    res.json(navigationSummary);
  } catch (error) {
    console.error('Error starting navigation:', error);
    next(error);
  }
};


import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15;

// Socket.IO server URL (your backend URL)
const SOCKET_SERVER_URL = process.env.NODE_ENV === 'production'
  ? window.location.origin
  : 'http://localhost:5000';

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedUtilityType, setSelectedUtilityType] = useState('all');

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  // States for Directions/Routing
  const [showDirectionsForm, setShowDirectionsForm] = useState(false);
  const [directionsOrigin, setDirectionsOrigin] = useState('');
  const [directionsDestination, setDirectionsDestination] = useState('');
  const [directionsTravelMode, setDirectionsTravelMode] = useState('driving');
  const [directionsResult, setDirectionsResult] = useState(null);
  const [directionsError, setDirectionsError] = useState('');
  const [directionsLoading, setDirectionsLoading] = useState(false);

  // States for Navigation
  const [showNavigationForm, setShowNavigationForm] = useState(false);
  const [navigationDestination, setNavigationDestination] = useState('');
  const [navigationTravelMode, setNavigationTravelMode] = useState('driving');
  const [navigationResult, setNavigationResult] = useState(null); // Stores the navigation data from API
  const [navigationError, setNavigationError] = useState('');
  const [navigationLoading, setNavigationLoading] = useState(false);


  const mapRef = useRef();

  // Fetch initial map data
  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const propertiesRes = await api.get('/properties/public');
      setProperties(propertiesRes.data);

      const utilityRes = await api.get('/api/utilities/public');
      setUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMapData();

    // Setup WebSocket connection
    const socket = io(SOCKET_SERVER_URL);

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('utilityStatusUpdate', (updatedUtility) => {
      console.log('Received real-time utility update:', updatedUtility);
      setUtilityPoints(prevUtilityPoints =>
        prevUtilityPoints.map(point =>
          point._id === updatedUtility._id ? { ...point, status: updatedUtility.status } : point
        )
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.disconnect();
    };
  }, [fetchMapData]);

  // Derived state for filtered items based on search and layer control
  const filteredMapItems = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();

    const propertiesToShow = showProperties
      ? properties.filter(p => {
          const matchesQuery = !searchQuery ||
            p.address.toLowerCase().includes(lowerCaseQuery) ||
            p.type.toLowerCase().includes(lowerCaseQuery) ||
            p.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedPropertyType === 'all' || p.type === selectedPropertyType;
          return matchesQuery && matchesType;
        })
      : [];

    const utilitiesToShow = showUtilities
      ? utilityPoints.filter(u => {
          const matchesQuery = !searchQuery ||
            u.name.toLowerCase().includes(lowerCaseQuery) ||
            u.type.toLowerCase().includes(lowerCaseQuery) ||
            u.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedUtilityType === 'all' || u.type === selectedUtilityType;
          return matchesQuery && matchesType;
        })
      : [];

    return { properties: propertiesToShow, utilities: utilitiesToShow };
  }, [searchQuery, properties, utilityPoints, showProperties, showUtilities, selectedPropertyType, selectedUtilityType]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: addFormData.status,
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData();
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type));
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type));
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  // Handle Directions Submission
  const handleGetDirections = async (e) => {
    e.preventDefault();
    setDirectionsLoading(true);
    setDirectionsError('');
    setDirectionsResult(null);
    setNavigationResult(null); // Clear navigation results if getting directions

    if (!directionsDestination) {
      setDirectionsError('Destination is required for directions.');
      setDirectionsLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/directions', {
        origin: directionsOrigin || 'MY_LOCATION',
        destination: directionsDestination,
        travelMode: directionsTravelMode,
      }, config);

      setDirectionsResult(response.data);

    } catch (err) {
      console.error('Error getting directions:', err.response?.data?.message || err.message);
      setDirectionsError(err.response?.data?.message || err.message || 'Failed to get directions. Please check inputs.');
    } finally {
      setDirectionsLoading(false);
    }
  };

  // Handle Navigation Submission
  const handleStartNavigation = async (e) => {
    e.preventDefault();
    setNavigationLoading(true);
    setNavigationError('');
    setNavigationResult(null); // Clear previous navigation results
    setDirectionsResult(null); // Clear directions results if starting navigation

    if (!navigationDestination) {
      setNavigationError('Destination is required to start navigation.');
      setNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/navigate', {
        destination: navigationDestination,
        travelMode: navigationTravelMode,
      }, config);

      setNavigationResult(response.data);
      // IMPORTANT: For actual navigation, you would typically redirect the user
      // to the Google Maps app or web interface using the provided URL.
      if (response.data.mapUrl) {
        window.open(response.data.mapUrl, '_blank'); // Open in new tab
      } else if (response.data.routes && response.data.routes.length > 0 && response.data.routes[0].url) {
         window.open(response.data.routes[0].url, '_blank'); // Fallback to route-specific URL
      } else {
          setNavigationError('Navigation started, but no map URL provided. Check Google Maps directly.');
      }

    } catch (err) {
      console.error('Error starting navigation:', err.response?.data?.message || err.message);
      setNavigationError(err.response?.data?.message || err.message || 'Failed to start navigation. Please check inputs.');
    } finally {
      setNavigationLoading(false);
    }
  };


  // Function to render the route on the map using GeoJSON (if available from API)
  const renderRouteOnMap = useMemo(() => {
    if (!directionsResult || !directionsResult.routes || directionsResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Route Summary</h3>
        {directionsResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Distance:</strong> {route.distance}</p>
            <p><strong>Duration:</strong> {route.duration}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Google Maps</a></p>
          </div>
        ))}
      </div>
    );
  }, [directionsResult]);

  // Render navigation result summary (optional, as navigation typically redirects)
  const renderNavigationSummary = useMemo(() => {
    if (!navigationResult || !navigationResult.routes || navigationResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Navigation Started!</h3>
        {navigationResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Destination:</strong> {route.endAddress}</p>
            <p><strong>Estimated Duration:</strong> {route.duration}</p>
            <p><strong>Estimated Distance:</strong> {route.distance}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p className="mt-2 text-green-600 font-medium">Redirecting to Google Maps...</p>
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Click here if not redirected</a></p>
          </div>
        ))}
      </div>
    );
  }, [navigationResult]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError || directionsError || navigationError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError || directionsError || navigationError}</span>
          </div>
        )}

        {/* Search Bar and Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
              setGeocodingError('');
              // Hide other forms
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
          <button
            onClick={() => {
              setShowDirectionsForm(!showDirectionsForm);
              setDirectionsError('');
              setDirectionsResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300 shadow"
          >
            {showDirectionsForm ? 'Cancel Directions' : 'Get Directions'}
          </button>
          <button
            onClick={() => {
              setShowNavigationForm(!showNavigationForm);
              setNavigationError('');
              setNavigationResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-300 shadow"
          >
            {showNavigationForm ? 'Cancel Navigation' : 'Start Navigation'}
          </button>
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   {/* Add status selection for utility points if you want to manually set initial status */}
                  <div className="md:col-span-2">
                    <label htmlFor="utilityStatus" className="block text-sm font-medium text-text-secondary mb-1">Status</label>
                    <select
                      name="status"
                      value={addFormData.status}
                      onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    >
                      <option value="operational">Operational</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="faulty">Faulty</option>
                    </select>
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Directions Form (Conditional) */}
        {showDirectionsForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Get Directions</h3>
            <form onSubmit={handleGetDirections} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="directionsOrigin" className="block text-sm font-medium text-text-secondary mb-1">Origin (e.g., "MY_LOCATION", "Estate Gate", or an address)</label>
                <input type="text" id="directionsOrigin" value={directionsOrigin} onChange={(e) => setDirectionsOrigin(e.target.value)}
                  placeholder="e.g., MY_LOCATION"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="directionsDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Plot 15B", "Water Pump A", or an address)</label>
                <input type="text" id="directionsDestination" required value={directionsDestination} onChange={(e) => setDirectionsDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="travelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="travelMode" value={directionsTravelMode} onChange={(e) => setDirectionsTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    directionsLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600'
                  }`}
                  disabled={directionsLoading}
                >
                  {directionsLoading ? 'Getting Directions...' : 'Get Directions'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Navigation Form (Conditional) */}
        {showNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Start Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              This will attempt to start live navigation in Google Maps.
            </p>
            <form onSubmit={handleStartNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="navigationDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Estate Office", "Faulty Transformer", or an address)</label>
                <input type="text" id="navigationDestination" required value={navigationDestination} onChange={(e) => setNavigationDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="navigationTravelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="navigationTravelMode" value={navigationTravelMode} onChange={(e) => setNavigationTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    navigationLoading ? 'bg-purple-300 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600'
                  }`}
                  disabled={navigationLoading}
                >
                  {navigationLoading ? 'Starting Navigation...' : 'Start Navigation'}
                </button>
              </div>
            </form>
          </div>
        )}


        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200 relative">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        utility.status === 'faulty' ? L.icon({
                            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1000/1000676.png',
                            iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32],
                            className: 'filter brightness-75 hue-rotate-180 saturate-150'
                        }) :
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className={`capitalize font-bold ${utility.status === 'faulty' ? 'text-red-600' : utility.status === 'under_maintenance' ? 'text-orange-500' : 'text-green-600'}`}>
                            {utility.status?.replace(/_/g, ' ') || 'N/A'}
                          </span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
            {renderRouteOnMap}
            {renderNavigationSummary} {/* Display navigation summary on top of the map */}
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;



// server/routes/mapRoutes.js
const express = require('express');
const router = express.Router();
const { findDirections, startNavigation, searchAlongRoute } = require('../controllers/mapController'); // Import new controller function
const { protect, authorize } = require('../middleware/authMiddleware');

// Route to get directions
router.post('/directions', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), findDirections);

// Route to start navigation
router.post('/navigate', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), startNavigation);

// Route to search along a route
router.post('/search-along-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), searchAlongRoute); // Add this line

module.exports = router;// server/routes/mapRoutes.js
const express = require('express');
const router = express.Router();
const { findDirections, startNavigation, searchAlongRoute } = require('../controllers/mapController'); // Import new controller function
const { protect, authorize } = require('../middleware/authMiddleware');

// Route to get directions
router.post('/directions', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), findDirections);

// Route to start navigation
router.post('/navigate', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), startNavigation);

// Route to search along a route
router.post('/search-along-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), searchAlongRoute); // Add this line

module.exports = router;



// server/controllers/mapController.js
const maps_navigation = require('@googlemaps/maps-navigation');

// ... (existing findDirections and startNavigation exports) ...

// @desc    Search for places along a route
// @route   POST /api/map/search-along-route
// @access  Private (estate_manager, maintenance_staff, resident)
exports.searchAlongRoute = async (req, res, next) => {
  const { query, routeId } = req.body;

  if (!query) {
    return res.status(400).json({ message: 'Search query is required.' });
  }
  if (!routeId) {
    return res.status(400).json({ message: 'A route ID is required to search along a route. Please get directions or start navigation first.' });
  }

  try {
    // Call the maps_navigation tool's search_along_route function
    const searchResults = await maps_navigation.search_along_route({
      query,
      routeId,
    });

    if (typeof searchResults === 'string' && searchResults.includes('Error')) {
      // Handle tool errors (e.g., "No places found")
      return res.status(400).json({ message: searchResults });
    }

    res.json(searchResults);
  } catch (error) {
    console.error('Error searching along route:', error);
    next(error);
  }
};


import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15;

// Socket.IO server URL (your backend URL)
const SOCKET_SERVER_URL = process.env.NODE_ENV === 'production'
  ? window.location.origin
  : 'http://localhost:5000';

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedUtilityType, setSelectedUtilityType] = useState('all');

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  // States for Directions/Routing
  const [showDirectionsForm, setShowDirectionsForm] = useState(false);
  const [directionsOrigin, setDirectionsOrigin] = useState('');
  const [directionsDestination, setDirectionsDestination] = useState('');
  const [directionsTravelMode, setDirectionsTravelMode] = useState('driving');
  const [directionsResult, setDirectionsResult] = useState(null); // Stores the route data from API
  const [directionsError, setDirectionsError] = useState('');
  const [directionsLoading, setDirectionsLoading] = useState(false);

  // States for Navigation
  const [showNavigationForm, setShowNavigationForm] = useState(false);
  const [navigationDestination, setNavigationDestination] = useState('');
  const [navigationTravelMode, setNavigationTravelMode] = useState('driving');
  const [navigationResult, setNavigationResult] = useState(null);
  const [navigationError, setNavigationError] = useState('');
  const [navigationLoading, setNavigationLoading] = useState(false);

  // State for Search Along Route
  const [showSearchAlongRouteForm, setShowSearchAlongRouteForm] = useState(false);
  const [searchAlongRouteQuery, setSearchAlongRouteQuery] = useState('');
  const [searchAlongRouteResults, setSearchAlongRouteResults] = useState(null); // Stores places found along route
  const [searchAlongRouteError, setSearchAlongRouteError] = useState('');
  const [searchAlongRouteLoading, setSearchAlongRouteLoading] = useState(false);
  const [currentRouteId, setCurrentRouteId] = useState(null); // Stores the routeId from last directions/navigation


  const mapRef = useRef();

  // Fetch initial map data
  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const propertiesRes = await api.get('/properties/public');
      setProperties(propertiesRes.data);

      const utilityRes = await api.get('/api/utilities/public');
      setUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMapData();

    // Setup WebSocket connection
    const socket = io(SOCKET_SERVER_URL);

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('utilityStatusUpdate', (updatedUtility) => {
      console.log('Received real-time utility update:', updatedUtility);
      setUtilityPoints(prevUtilityPoints =>
        prevUtilityPoints.map(point =>
          point._id === updatedUtility._id ? { ...point, status: updatedUtility.status } : point
        )
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.disconnect();
    };
  }, [fetchMapData]);

  // Derived state for filtered items based on search and layer control
  const filteredMapItems = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();

    const propertiesToShow = showProperties
      ? properties.filter(p => {
          const matchesQuery = !searchQuery ||
            p.address.toLowerCase().includes(lowerCaseQuery) ||
            p.type.toLowerCase().includes(lowerCaseQuery) ||
            p.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedPropertyType === 'all' || p.type === selectedPropertyType;
          return matchesQuery && matchesType;
        })
      : [];

    const utilitiesToShow = showUtilities
      ? utilityPoints.filter(u => {
          const matchesQuery = !searchQuery ||
            u.name.toLowerCase().includes(lowerCaseQuery) ||
            u.type.toLowerCase().includes(lowerCaseQuery) ||
            u.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedUtilityType === 'all' || u.type === selectedUtilityType;
          return matchesQuery && matchesType;
        })
      : [];

    return { properties: propertiesToShow, utilities: utilitiesToShow };
  }, [searchQuery, properties, utilityPoints, showProperties, showUtilities, selectedPropertyType, selectedUtilityType]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: addFormData.status,
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData();
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type));
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type));
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  // Handle Directions Submission
  const handleGetDirections = async (e) => {
    e.preventDefault();
    setDirectionsLoading(true);
    setDirectionsError('');
    setDirectionsResult(null);
    setNavigationResult(null);
    setSearchAlongRouteResults(null); // Clear search along route results

    if (!directionsDestination) {
      setDirectionsError('Destination is required for directions.');
      setDirectionsLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/directions', {
        origin: directionsOrigin || 'MY_LOCATION',
        destination: directionsDestination,
        travelMode: directionsTravelMode,
      }, config);

      setDirectionsResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
      } else {
        setCurrentRouteId(null);
      }

    } catch (err) {
      console.error('Error getting directions:', err.response?.data?.message || err.message);
      setDirectionsError(err.response?.data?.message || err.message || 'Failed to get directions. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
    } finally {
      setDirectionsLoading(false);
    }
  };

  // Handle Navigation Submission
  const handleStartNavigation = async (e) => {
    e.preventDefault();
    setNavigationLoading(true);
    setNavigationError('');
    setNavigationResult(null);
    setDirectionsResult(null);
    setSearchAlongRouteResults(null); // Clear search along route results

    if (!navigationDestination) {
      setNavigationError('Destination is required to start navigation.');
      setNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/navigate', {
        destination: navigationDestination,
        travelMode: navigationTravelMode,
      }, config);

      setNavigationResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
      } else {
        setCurrentRouteId(null);
      }

      if (response.data.mapUrl) {
        window.open(response.data.mapUrl, '_blank');
      } else if (response.data.routes && response.data.routes.length > 0 && response.data.routes[0].url) {
         window.open(response.data.routes[0].url, '_blank');
      } else {
          setNavigationError('Navigation started, but no map URL provided. Check Google Maps directly.');
      }

    } catch (err) {
      console.error('Error starting navigation:', err.response?.data?.message || err.message);
      setNavigationError(err.response?.data?.message || err.message || 'Failed to start navigation. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
    } finally {
      setNavigationLoading(false);
    }
  };

  // Handle Search Along Route Submission
  const handleSearchAlongRoute = async (e) => {
    e.preventDefault();
    setSearchAlongRouteLoading(true);
    setSearchAlongRouteError('');
    setSearchAlongRouteResults(null); // Clear previous results

    if (!searchAlongRouteQuery) {
      setSearchAlongRouteError('Search query is required.');
      setSearchAlongRouteLoading(false);
      return;
    }
    if (!currentRouteId) {
      setSearchAlongRouteError('No active route found. Please get directions or start navigation first.');
      setSearchAlongRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/search-along-route', {
        query: searchAlongRouteQuery,
        routeId: currentRouteId,
      }, config);

      setSearchAlongRouteResults(response.data);

    } catch (err) {
      console.error('Error searching along route:', err.response?.data?.message || err.message);
      setSearchAlongRouteError(err.response?.data?.message || err.message || 'Failed to search along route. Ensure a route is active.');
    } finally {
      setSearchAlongRouteLoading(false);
    }
  };


  // Function to render the route on the map using GeoJSON (if available from API)
  const renderRouteOnMap = useMemo(() => {
    if (!directionsResult || !directionsResult.routes || directionsResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Route Summary</h3>
        {directionsResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Distance:</strong> {route.distance}</p>
            <p><strong>Duration:</strong> {route.duration}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Google Maps</a></p>
          </div>
        ))}
      </div>
    );
  }, [directionsResult]);

  // Render navigation result summary (optional, as navigation typically redirects)
  const renderNavigationSummary = useMemo(() => {
    if (!navigationResult || !navigationResult.routes || navigationResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Navigation Started!</h3>
        {navigationResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Destination:</strong> {route.endAddress}</p>
            <p><strong>Estimated Duration:</strong> {route.duration}</p>
            <p><strong>Estimated Distance:</strong> {route.distance}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p className="mt-2 text-green-600 font-medium">Redirecting to Google Maps...</p>
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Click here if not redirected</a></p>
          </div>
        ))}
      </div>
    );
  }, [navigationResult]);

  // Render search along route results
  const renderSearchAlongRouteResults = useMemo(() => {
    if (!searchAlongRouteResults || !searchAlongRouteResults.places || searchAlongRouteResults.places.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-xs">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Places Along Route ({searchAlongRouteResults.query})</h3>
        {searchAlongRouteResults.places.map((place, index) => (
          <div key={place.id || index} className="text-sm text-text-secondary mb-3 border-b pb-2 last:border-b-0 last:pb-0">
            <p className="font-medium text-text-DEFAULT">{place.name}</p>
            <p>{place.address}</p>
            {searchAlongRouteResults.detours && searchAlongRouteResults.detours[index] && (
              <p>Detour: {searchAlongRouteResults.detours[index].detourDuration} ({searchAlongRouteResults.detours[index].detourDistance})</p>
            )}
            {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
            {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
          </div>
        ))}
      </div>
    );
  }, [searchAlongRouteResults]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError || directionsError || navigationError || searchAlongRouteError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError || directionsError || navigationError || searchAlongRouteError}</span>
          </div>
        )}

        {/* Search Bar and Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
              setGeocodingError('');
              // Hide other forms
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
          <button
            onClick={() => {
              setShowDirectionsForm(!showDirectionsForm);
              setDirectionsError('');
              setDirectionsResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300 shadow"
          >
            {showDirectionsForm ? 'Cancel Directions' : 'Get Directions'}
          </button>
          <button
            onClick={() => {
              setShowNavigationForm(!showNavigationForm);
              setNavigationError('');
              setNavigationResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowSearchAlongRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-300 shadow"
          >
            {showNavigationForm ? 'Cancel Navigation' : 'Start Navigation'}
          </button>
          <button
            onClick={() => {
              setShowSearchAlongRouteForm(!showSearchAlongRouteForm);
              setSearchAlongRouteError('');
              setSearchAlongRouteResults(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors duration-300 shadow"
          >
            {showSearchAlongRouteForm ? 'Cancel Search' : 'Search Along Route'}
          </button>
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   {/* Add status selection for utility points if you want to manually set initial status */}
                  <div className="md:col-span-2">
                    <label htmlFor="utilityStatus" className="block text-sm font-medium text-text-secondary mb-1">Status</label>
                    <select
                      name="status"
                      value={addFormData.status}
                      onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    >
                      <option value="operational">Operational</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="faulty">Faulty</option>
                    </select>
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Directions Form (Conditional) */}
        {showDirectionsForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Get Directions</h3>
            <form onSubmit={handleGetDirections} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="directionsOrigin" className="block text-sm font-medium text-text-secondary mb-1">Origin (e.g., "MY_LOCATION", "Estate Gate", or an address)</label>
                <input type="text" id="directionsOrigin" value={directionsOrigin} onChange={(e) => setDirectionsOrigin(e.target.value)}
                  placeholder="e.g., MY_LOCATION"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="directionsDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Plot 15B", "Water Pump A", or an address)</label>
                <input type="text" id="directionsDestination" required value={directionsDestination} onChange={(e) => setDirectionsDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="travelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="travelMode" value={directionsTravelMode} onChange={(e) => setDirectionsTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    directionsLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600'
                  }`}
                  disabled={directionsLoading}
                >
                  {directionsLoading ? 'Getting Directions...' : 'Get Directions'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Navigation Form (Conditional) */}
        {showNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Start Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              This will attempt to start live navigation in Google Maps.
            </p>
            <form onSubmit={handleStartNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="navigationDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Estate Office", "Faulty Transformer", or an address)</label>
                <input type="text" id="navigationDestination" required value={navigationDestination} onChange={(e) => setNavigationDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="navigationTravelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="navigationTravelMode" value={navigationTravelMode} onChange={(e) => setNavigationTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    navigationLoading ? 'bg-purple-300 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600'
                  }`}
                  disabled={navigationLoading}
                >
                  {navigationLoading ? 'Starting Navigation...' : 'Start Navigation'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search Along Route Form (Conditional) */}
        {showSearchAlongRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Search Along Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Requires an active route. Please get directions or start navigation first.
            </p>
            <form onSubmit={handleSearchAlongRoute} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="searchAlongRouteQuery" className="block text-sm font-medium text-text-secondary mb-1">Search Query (e.g., "water pump", "gas station", "restaurant")</label>
                <input type="text" id="searchAlongRouteQuery" required value={searchAlongRouteQuery} onChange={(e) => setSearchAlongRouteQuery(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    searchAlongRouteLoading || !currentRouteId ? 'bg-orange-300 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600'
                  }`}
                  disabled={searchAlongRouteLoading || !currentRouteId}
                >
                  {searchAlongRouteLoading ? 'Searching...' : 'Search Along Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}


        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200 relative">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        utility.status === 'faulty' ? L.icon({
                            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1000/1000676.png',
                            iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32],
                            className: 'filter brightness-75 hue-rotate-180 saturate-150'
                        }) :
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className={`capitalize font-bold ${utility.status === 'faulty' ? 'text-red-600' : utility.status === 'under_maintenance' ? 'text-orange-500' : 'text-green-600'}`}>
                            {utility.status?.replace(/_/g, ' ') || 'N/A'}
                          </span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Markers for Search Along Route Results */}
              {searchAlongRouteResults && searchAlongRouteResults.places && searchAlongRouteResults.places.map((place) => (
                <Marker
                  key={place.id}
                  position={[place.latitude, place.longitude]} // Assuming place object has latitude/longitude
                  icon={L.icon({
                    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684809.png', // Example: a generic pin icon for found places
                    iconSize: [32, 32],
                    iconAnchor: [16, 32],
                    popupAnchor: [0, -32]
                  })}
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">{place.name}</div>
                    <div className="text-sm text-text-secondary">
                      <p>{place.address}</p>
                      {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
                      {place.detourDuration && place.detourDistance && (
                        <p>Detour: {place.detourDuration} ({place.detourDistance})</p>
                      )}
                      {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
                    </div>
                  </Popup>
                </Marker>
              ))}


              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
            {renderRouteOnMap}
            {renderNavigationSummary}
            {renderSearchAlongRouteResults} {/* Display search along route results */}
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;



import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15;

// Socket.IO server URL (your backend URL)
const SOCKET_SERVER_URL = process.env.NODE_ENV === 'production'
  ? window.location.origin
  : 'http://localhost:5000';

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedUtilityType, setSelectedUtilityType] = useState('all');

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  // States for Directions/Routing
  const [showDirectionsForm, setShowDirectionsForm] = useState(false);
  const [directionsOrigin, setDirectionsOrigin] = useState('');
  const [directionsDestination, setDirectionsDestination] = useState('');
  const [directionsTravelMode, setDirectionsTravelMode] = useState('driving');
  const [directionsResult, setDirectionsResult] = useState(null); // Stores the route data from API
  const [directionsError, setDirectionsError] = useState('');
  const [directionsLoading, setDirectionsLoading] = useState(false);

  // States for Navigation
  const [showNavigationForm, setShowNavigationForm] = useState(false);
  const [navigationDestination, setNavigationDestination] = useState('');
  const [navigationTravelMode, setNavigationTravelMode] = useState('driving');
  const [navigationResult, setNavigationResult] = useState(null);
  const [navigationError, setNavigationError] = useState('');
  const [navigationLoading, setNavigationLoading] = useState(false);

  // State for Search Along Route
  const [showSearchAlongRouteForm, setShowSearchAlongRouteForm] = useState(false);
  const [searchAlongRouteQuery, setSearchAlongRouteQuery] = useState('');
  const [searchAlongRouteResults, setSearchAlongRouteResults] = useState(null); // Stores places found along route
  const [searchAlongRouteError, setSearchAlongRouteError] = useState('');
  const [searchAlongRouteLoading, setSearchAlongRouteLoading] = useState(false);
  const [currentRouteId, setCurrentRouteId] = useState(null); // Stores the routeId from last directions/navigation


  const mapRef = useRef();

  // Fetch initial map data
  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const propertiesRes = await api.get('/properties/public');
      setProperties(propertiesRes.data);

      const utilityRes = await api.get('/api/utilities/public');
      setUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMapData();

    // Setup WebSocket connection
    const socket = io(SOCKET_SERVER_URL);

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('utilityStatusUpdate', (updatedUtility) => {
      console.log('Received real-time utility update:', updatedUtility);
      setUtilityPoints(prevUtilityPoints =>
        prevUtilityPoints.map(point =>
          point._id === updatedUtility._id ? { ...point, status: updatedUtility.status } : point
        )
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.disconnect();
    };
  }, [fetchMapData]);

  // Derived state for filtered items based on search and layer control
  const filteredMapItems = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();

    const propertiesToShow = showProperties
      ? properties.filter(p => {
          const matchesQuery = !searchQuery ||
            p.address.toLowerCase().includes(lowerCaseQuery) ||
            p.type.toLowerCase().includes(lowerCaseQuery) ||
            p.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedPropertyType === 'all' || p.type === selectedPropertyType;
          return matchesQuery && matchesType;
        })
      : [];

    const utilitiesToShow = showUtilities
      ? utilityPoints.filter(u => {
          const matchesQuery = !searchQuery ||
            u.name.toLowerCase().includes(lowerCaseQuery) ||
            u.type.toLowerCase().includes(lowerCaseQuery) ||
            u.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedUtilityType === 'all' || u.type === selectedUtilityType;
          return matchesQuery && matchesType;
        })
      : [];

    return { properties: propertiesToShow, utilities: utilitiesToShow };
  }, [searchQuery, properties, utilityPoints, showProperties, showUtilities, selectedPropertyType, selectedUtilityType]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: addFormData.status,
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData();
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type));
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type));
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  // Handle Directions Submission
  const handleGetDirections = async (e) => {
    e.preventDefault();
    setDirectionsLoading(true);
    setDirectionsError('');
    setDirectionsResult(null);
    setNavigationResult(null);
    setSearchAlongRouteResults(null); // Clear search along route results

    if (!directionsDestination) {
      setDirectionsError('Destination is required for directions.');
      setDirectionsLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/directions', {
        origin: directionsOrigin || 'MY_LOCATION',
        destination: directionsDestination,
        travelMode: directionsTravelMode,
      }, config);

      setDirectionsResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
      } else {
        setCurrentRouteId(null);
      }

    } catch (err) {
      console.error('Error getting directions:', err.response?.data?.message || err.message);
      setDirectionsError(err.response?.data?.message || err.message || 'Failed to get directions. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
    } finally {
      setDirectionsLoading(false);
    }
  };

  // Handle Navigation Submission
  const handleStartNavigation = async (e) => {
    e.preventDefault();
    setNavigationLoading(true);
    setNavigationError('');
    setNavigationResult(null);
    setDirectionsResult(null);
    setSearchAlongRouteResults(null); // Clear search along route results

    if (!navigationDestination) {
      setNavigationError('Destination is required to start navigation.');
      setNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/navigate', {
        destination: navigationDestination,
        travelMode: navigationTravelMode,
      }, config);

      setNavigationResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
      } else {
        setCurrentRouteId(null);
      }

      if (response.data.mapUrl) {
        window.open(response.data.mapUrl, '_blank');
      } else if (response.data.routes && response.data.routes.length > 0 && response.data.routes[0].url) {
         window.open(response.data.routes[0].url, '_blank');
      } else {
          setNavigationError('Navigation started, but no map URL provided. Check Google Maps directly.');
      }

    } catch (err) {
      console.error('Error starting navigation:', err.response?.data?.message || err.message);
      setNavigationError(err.response?.data?.message || err.message || 'Failed to start navigation. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
    } finally {
      setNavigationLoading(false);
    }
  };

  // Handle Search Along Route Submission
  const handleSearchAlongRoute = async (e) => {
    e.preventDefault();
    setSearchAlongRouteLoading(true);
    setSearchAlongRouteError('');
    setSearchAlongRouteResults(null); // Clear previous results

    if (!searchAlongRouteQuery) {
      setSearchAlongRouteError('Search query is required.');
      setSearchAlongRouteLoading(false);
      return;
    }
    if (!currentRouteId) {
      setSearchAlongRouteError('No active route found. Please get directions or start navigation first.');
      setSearchAlongRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/search-along-route', {
        query: searchAlongRouteQuery,
        routeId: currentRouteId,
      }, config);

      setSearchAlongRouteResults(response.data);

    } catch (err) {
      console.error('Error searching along route:', err.response?.data?.message || err.message);
      setSearchAlongRouteError(err.response?.data?.message || err.message || 'Failed to search along route. Ensure a route is active.');
    } finally {
      setSearchAlongRouteLoading(false);
    }
  };


  // Function to render the route on the map using GeoJSON (if available from API)
  const renderRouteOnMap = useMemo(() => {
    if (!directionsResult || !directionsResult.routes || directionsResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Route Summary</h3>
        {directionsResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Distance:</strong> {route.distance}</p>
            <p><strong>Duration:</strong> {route.duration}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Google Maps</a></p>
          </div>
        ))}
      </div>
    );
  }, [directionsResult]);

  // Render navigation result summary (optional, as navigation typically redirects)
  const renderNavigationSummary = useMemo(() => {
    if (!navigationResult || !navigationResult.routes || navigationResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Navigation Started!</h3>
        {navigationResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Destination:</strong> {route.endAddress}</p>
            <p><strong>Estimated Duration:</strong> {route.duration}</p>
            <p><strong>Estimated Distance:</strong> {route.distance}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p className="mt-2 text-green-600 font-medium">Redirecting to Google Maps...</p>
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Click here if not redirected</a></p>
          </div>
        ))}
      </div>
    );
  }, [navigationResult]);

  // Render search along route results
  const renderSearchAlongRouteResults = useMemo(() => {
    if (!searchAlongRouteResults || !searchAlongRouteResults.places || searchAlongRouteResults.places.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-xs">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Places Along Route ({searchAlongRouteResults.query})</h3>
        {searchAlongRouteResults.places.map((place, index) => (
          <div key={place.id || index} className="text-sm text-text-secondary mb-3 border-b pb-2 last:border-b-0 last:pb-0">
            <p className="font-medium text-text-DEFAULT">{place.name}</p>
            <p>{place.address}</p>
            {searchAlongRouteResults.detours && searchAlongRouteResults.detours[index] && (
              <p>Detour: {searchAlongRouteResults.detours[index].detourDuration} ({searchAlongRouteResults.detours[index].detourDistance})</p>
            )}
            {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
            {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
          </div>
        ))}
      </div>
    );
  }, [searchAlongRouteResults]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError || directionsError || navigationError || searchAlongRouteError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError || directionsError || navigationError || searchAlongRouteError}</span>
          </div>
        )}

        {/* Search Bar and Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
              setGeocodingError('');
              // Hide other forms
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
          <button
            onClick={() => {
              setShowDirectionsForm(!showDirectionsForm);
              setDirectionsError('');
              setDirectionsResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300 shadow"
          >
            {showDirectionsForm ? 'Cancel Directions' : 'Get Directions'}
          </button>
          <button
            onClick={() => {
              setShowNavigationForm(!showNavigationForm);
              setNavigationError('');
              setNavigationResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowSearchAlongRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-300 shadow"
          >
            {showNavigationForm ? 'Cancel Navigation' : 'Start Navigation'}
          </button>
          <button
            onClick={() => {
              setShowSearchAlongRouteForm(!showSearchAlongRouteForm);
              setSearchAlongRouteError('');
              setSearchAlongRouteResults(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors duration-300 shadow"
          >
            {showSearchAlongRouteForm ? 'Cancel Search' : 'Search Along Route'}
          </button>
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   {/* Add status selection for utility points if you want to manually set initial status */}
                  <div className="md:col-span-2">
                    <label htmlFor="utilityStatus" className="block text-sm font-medium text-text-secondary mb-1">Status</label>
                    <select
                      name="status"
                      value={addFormData.status}
                      onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    >
                      <option value="operational">Operational</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="faulty">Faulty</option>
                    </select>
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Directions Form (Conditional) */}
        {showDirectionsForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Get Directions</h3>
            <form onSubmit={handleGetDirections} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="directionsOrigin" className="block text-sm font-medium text-text-secondary mb-1">Origin (e.g., "MY_LOCATION", "Estate Gate", or an address)</label>
                <input type="text" id="directionsOrigin" value={directionsOrigin} onChange={(e) => setDirectionsOrigin(e.target.value)}
                  placeholder="e.g., MY_LOCATION"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="directionsDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Plot 15B", "Water Pump A", or an address)</label>
                <input type="text" id="directionsDestination" required value={directionsDestination} onChange={(e) => setDirectionsDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="travelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="travelMode" value={directionsTravelMode} onChange={(e) => setDirectionsTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    directionsLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600'
                  }`}
                  disabled={directionsLoading}
                >
                  {directionsLoading ? 'Getting Directions...' : 'Get Directions'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Navigation Form (Conditional) */}
        {showNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Start Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              This will attempt to start live navigation in Google Maps.
            </p>
            <form onSubmit={handleStartNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="navigationDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Estate Office", "Faulty Transformer", or an address)</label>
                <input type="text" id="navigationDestination" required value={navigationDestination} onChange={(e) => setNavigationDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="navigationTravelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="navigationTravelMode" value={navigationTravelMode} onChange={(e) => setNavigationTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    navigationLoading ? 'bg-purple-300 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600'
                  }`}
                  disabled={navigationLoading}
                >
                  {navigationLoading ? 'Starting Navigation...' : 'Start Navigation'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search Along Route Form (Conditional) */}
        {showSearchAlongRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Search Along Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Requires an active route. Please get directions or start navigation first.
            </p>
            <form onSubmit={handleSearchAlongRoute} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="searchAlongRouteQuery" className="block text-sm font-medium text-text-secondary mb-1">Search Query (e.g., "water pump", "gas station", "restaurant")</label>
                <input type="text" id="searchAlongRouteQuery" required value={searchAlongRouteQuery} onChange={(e) => setSearchAlongRouteQuery(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    searchAlongRouteLoading || !currentRouteId ? 'bg-orange-300 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600'
                  }`}
                  disabled={searchAlongRouteLoading || !currentRouteId}
                >
                  {searchAlongRouteLoading ? 'Searching...' : 'Search Along Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}


        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200 relative">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        utility.status === 'faulty' ? L.icon({
                            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1000/1000676.png',
                            iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32],
                            className: 'filter brightness-75 hue-rotate-180 saturate-150'
                        }) :
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className={`capitalize font-bold ${utility.status === 'faulty' ? 'text-red-600' : utility.status === 'under_maintenance' ? 'text-orange-500' : 'text-green-600'}`}>
                            {utility.status?.replace(/_/g, ' ') || 'N/A'}
                          </span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Markers for Search Along Route Results */}
              {searchAlongRouteResults && searchAlongRouteResults.places && searchAlongRouteResults.places.map((place) => (
                <Marker
                  key={place.id}
                  position={[place.latitude, place.longitude]} // Assuming place object has latitude/longitude
                  icon={L.icon({
                    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684809.png', // Example: a generic pin icon for found places
                    iconSize: [32, 32],
                    iconAnchor: [16, 32],
                    popupAnchor: [0, -32]
                  })}
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">{place.name}</div>
                    <div className="text-sm text-text-secondary">
                      <p>{place.address}</p>
                      {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
                      {place.detourDuration && place.detourDistance && (
                        <p>Detour: {place.detourDuration} ({place.detourDistance})</p>
                      )}
                      {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
                    </div>
                  </Popup>
                </Marker>
              ))}


              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
            {renderRouteOnMap}
            {renderNavigationSummary}
            {renderSearchAlongRouteResults} {/* Display search along route results */}
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;



// server/routes/mapRoutes.js
const express = require('express');
const router = express.Router();
const {
  findDirections,
  startNavigation,
  searchAlongRoute,
  analyzeRoute // Import the new controller function
} = require('../controllers/mapController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Route to get directions
router.post('/directions', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), findDirections);

// Route to start navigation
router.post('/navigate', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), startNavigation);

// Route to search along a route
router.post('/search-along-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), searchAlongRoute);

// Route to analyze an existing route
router.post('/analyze-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), analyzeRoute); // Add this line

module.exports = router;



// server/controllers/mapController.js
const maps_navigation = require('@googlemaps/maps-navigation');

// ... (existing findDirections, startNavigation, searchAlongRoute exports) ...

// @desc    Analyze an existing route for real-time information
// @route   POST /api/map/analyze-route
// @access  Private (estate_manager, maintenance_staff, resident)
exports.analyzeRoute = async (req, res, next) => {
  const { routeId } = req.body;

  if (!routeId) {
    return res.status(400).json({ message: 'A route ID is required to analyze a route. Please get directions or start navigation first.' });
  }

  try {
    // Call the maps_navigation tool's analyze_route function
    const routeAnalysis = await maps_navigation.analyze_route({
      route_id: routeId, // Use route_id as required by the tool
    });

    if (typeof routeAnalysis === 'string' && routeAnalysis.includes('Error')) {
      // Handle tool errors (e.g., "Route not found", "No analysis available")
      return res.status(400).json({ message: routeAnalysis });
    }

    res.json(routeAnalysis);
  } catch (error) {
    console.error('Error analyzing route:', error);
    next(error);
  }
};


import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15;

// Socket.IO server URL (your backend URL)
const SOCKET_SERVER_URL = process.env.NODE_ENV === 'production'
  ? window.location.origin
  : 'http://localhost:5000';

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedUtilityType, setSelectedUtilityType] = useState('all');

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  // States for Directions/Routing
  const [showDirectionsForm, setShowDirectionsForm] = useState(false);
  const [directionsOrigin, setDirectionsOrigin] = useState('');
  const [directionsDestination, setDirectionsDestination] = useState('');
  const [directionsTravelMode, setDirectionsTravelMode] = useState('driving');
  const [directionsResult, setDirectionsResult] = useState(null); // Stores the route data from API
  const [directionsError, setDirectionsError] = useState('');
  const [directionsLoading, setDirectionsLoading] = useState(false);

  // States for Navigation
  const [showNavigationForm, setShowNavigationForm] = useState(false);
  const [navigationDestination, setNavigationDestination] = useState('');
  const [navigationTravelMode, setNavigationTravelMode] = useState('driving');
  const [navigationResult, setNavigationResult] = useState(null);
  const [navigationError, setNavigationError] = useState('');
  const [navigationLoading, setNavigationLoading] = useState(false);

  // State for Search Along Route
  const [showSearchAlongRouteForm, setShowSearchAlongRouteForm] = useState(false);
  const [searchAlongRouteQuery, setSearchAlongRouteQuery] = useState('');
  const [searchAlongRouteResults, setSearchAlongRouteResults] = useState(null); // Stores places found along route
  const [searchAlongRouteError, setSearchAlongRouteError] = useState('');
  const [searchAlongRouteLoading, setSearchAlongRouteLoading] = useState(false);

  // State for Analyze Route
  const [showAnalyzeRouteForm, setShowAnalyzeRouteForm] = useState(false);
  const [analyzeRouteResult, setAnalyzeRouteResult] = useState(null);
  const [analyzeRouteError, setAnalyzeRouteError] = useState('');
  const [analyzeRouteLoading, setAnalyzeRouteLoading] = useState(false);


  const [currentRouteId, setCurrentRouteId] = useState(null); // Stores the routeId from last directions/navigation


  const mapRef = useRef();

  // Fetch initial map data
  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const propertiesRes = await api.get('/properties/public');
      setProperties(propertiesRes.data);

      const utilityRes = await api.get('/api/utilities/public');
      setUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMapData();

    // Setup WebSocket connection
    const socket = io(SOCKET_SERVER_URL);

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('utilityStatusUpdate', (updatedUtility) => {
      console.log('Received real-time utility update:', updatedUtility);
      setUtilityPoints(prevUtilityPoints =>
        prevUtilityPoints.map(point =>
          point._id === updatedUtility._id ? { ...point, status: updatedUtility.status } : point
        )
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.disconnect();
    };
  }, [fetchMapData]);

  // Derived state for filtered items based on search and layer control
  const filteredMapItems = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();

    const propertiesToShow = showProperties
      ? properties.filter(p => {
          const matchesQuery = !searchQuery ||
            p.address.toLowerCase().includes(lowerCaseQuery) ||
            p.type.toLowerCase().includes(lowerCaseQuery) ||
            p.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedPropertyType === 'all' || p.type === selectedPropertyType;
          return matchesQuery && matchesType;
        })
      : [];

    const utilitiesToShow = showUtilities
      ? utilityPoints.filter(u => {
          const matchesQuery = !searchQuery ||
            u.name.toLowerCase().includes(lowerCaseQuery) ||
            u.type.toLowerCase().includes(lowerCaseQuery) ||
            u.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedUtilityType === 'all' || u.type === selectedUtilityType;
          return matchesQuery && matchesType;
        })
      : [];

    return { properties: propertiesToShow, utilities: utilitiesToShow };
  }, [searchQuery, properties, utilityPoints, showProperties, showUtilities, selectedPropertyType, selectedUtilityType]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: addFormData.status,
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData();
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type));
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type));
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  // Handle Directions Submission
  const handleGetDirections = async (e) => {
    e.preventDefault();
    setDirectionsLoading(true);
    setDirectionsError('');
    setDirectionsResult(null);
    setNavigationResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null); // Clear analysis results

    if (!directionsDestination) {
      setDirectionsError('Destination is required for directions.');
      setDirectionsLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/directions', {
        origin: directionsOrigin || 'MY_LOCATION',
        destination: directionsDestination,
        travelMode: directionsTravelMode,
      }, config);

      setDirectionsResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
      } else {
        setCurrentRouteId(null);
      }

    } catch (err) {
      console.error('Error getting directions:', err.response?.data?.message || err.message);
      setDirectionsError(err.response?.data?.message || err.message || 'Failed to get directions. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
    } finally {
      setDirectionsLoading(false);
    }
  };

  // Handle Navigation Submission
  const handleStartNavigation = async (e) => {
    e.preventDefault();
    setNavigationLoading(true);
    setNavigationError('');
    setNavigationResult(null);
    setDirectionsResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null); // Clear analysis results

    if (!navigationDestination) {
      setNavigationError('Destination is required to start navigation.');
      setNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/navigate', {
        destination: navigationDestination,
        travelMode: navigationTravelMode,
      }, config);

      setNavigationResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
      } else {
        setCurrentRouteId(null);
      }

      if (response.data.mapUrl) {
        window.open(response.data.mapUrl, '_blank');
      } else if (response.data.routes && response.data.routes.length > 0 && response.data.routes[0].url) {
         window.open(response.data.routes[0].url, '_blank');
      } else {
          setNavigationError('Navigation started, but no map URL provided. Check Google Maps directly.');
      }

    } catch (err) {
      console.error('Error starting navigation:', err.response?.data?.message || err.message);
      setNavigationError(err.response?.data?.message || err.message || 'Failed to start navigation. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
    } finally {
      setNavigationLoading(false);
    }
  };

  // Handle Search Along Route Submission
  const handleSearchAlongRoute = async (e) => {
    e.preventDefault();
    setSearchAlongRouteLoading(true);
    setSearchAlongRouteError('');
    setSearchAlongRouteResults(null);

    if (!searchAlongRouteQuery) {
      setSearchAlongRouteError('Search query is required.');
      setSearchAlongRouteLoading(false);
      return;
    }
    if (!currentRouteId) {
      setSearchAlongRouteError('No active route found. Please get directions or start navigation first.');
      setSearchAlongRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/search-along-route', {
        query: searchAlongRouteQuery,
        routeId: currentRouteId,
      }, config);

      setSearchAlongRouteResults(response.data);

    } catch (err) {
      console.error('Error searching along route:', err.response?.data?.message || err.message);
      setSearchAlongRouteError(err.response?.data?.message || err.message || 'Failed to search along route. Ensure a route is active.');
    } finally {
      setSearchAlongRouteLoading(false);
    }
  };

  // Handle Analyze Route Submission
  const handleAnalyzeRoute = async () => {
    setAnalyzeRouteLoading(true);
    setAnalyzeRouteError('');
    setAnalyzeRouteResult(null);

    if (!currentRouteId) {
      setAnalyzeRouteError('No active route found to analyze. Please get directions or start navigation first.');
      setAnalyzeRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/analyze-route', {
        routeId: currentRouteId,
      }, config);

      setAnalyzeRouteResult(response.data);

    } catch (err) {
      console.error('Error analyzing route:', err.response?.data?.message || err.message);
      setAnalyzeRouteError(err.response?.data?.message || err.message || 'Failed to analyze route. Ensure a route is active.');
    } finally {
      setAnalyzeRouteLoading(false);
    }
  };


  // Function to render the route on the map using GeoJSON (if available from API)
  const renderRouteOnMap = useMemo(() => {
    if (!directionsResult || !directionsResult.routes || directionsResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Route Summary</h3>
        {directionsResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Distance:</strong> {route.distance}</p>
            <p><strong>Duration:</strong> {route.duration}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Google Maps</a></p>
          </div>
        ))}
      </div>
    );
  }, [directionsResult]);

  // Render navigation result summary (optional, as navigation typically redirects)
  const renderNavigationSummary = useMemo(() => {
    if (!navigationResult || !navigationResult.routes || navigationResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Navigation Started!</h3>
        {navigationResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Destination:</strong> {route.endAddress}</p>
            <p><strong>Estimated Duration:</strong> {route.duration}</p>
            <p><strong>Estimated Distance:</strong> {route.distance}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p className="mt-2 text-green-600 font-medium">Redirecting to Google Maps...</p>
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Click here if not redirected</a></p>
          </div>
        ))}
      </div>
    );
  }, [navigationResult]);

  // Render search along route results
  const renderSearchAlongRouteResults = useMemo(() => {
    if (!searchAlongRouteResults || !searchAlongRouteResults.places || searchAlongRouteResults.places.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-xs">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Places Along Route ({searchAlongRouteResults.query})</h3>
        {searchAlongRouteResults.places.map((place, index) => (
          <div key={place.id || index} className="text-sm text-text-secondary mb-3 border-b pb-2 last:border-b-0 last:pb-0">
            <p className="font-medium text-text-DEFAULT">{place.name}</p>
            <p>{place.address}</p>
            {searchAlongRouteResults.detours && searchAlongRouteResults.detours[index] && (
              <p>Detour: {searchAlongRouteResults.detours[index].detourDuration} ({searchAlongRouteResults.detours[index].detourDistance})</p>
            )}
            {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
            {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
          </div>
        ))}
      </div>
    );
  }, [searchAlongRouteResults]);

  // Render analyze route results
  const renderAnalyzeRouteResults = useMemo(() => {
    if (!analyzeRouteResult) {
      return null;
    }

    return (
      <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-sm">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Route Analysis</h3>
        <div className="text-sm text-text-secondary">
          {analyzeRouteResult.traffic_conditions && (
            <p><strong>Traffic:</strong> {analyzeRouteResult.traffic_conditions}</p>
          )}
          {analyzeRouteResult.road_closures && analyzeRouteResult.road_closures.length > 0 && (
            <div>
              <p className="font-medium mt-2">Road Closures:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.road_closures.map((closure, index) => (
                  <li key={index}>{closure.description} (Impact: {closure.impact})</li>
                ))}
              </ul>
            </div>
          )}
          {analyzeRouteResult.events && analyzeRouteResult.events.length > 0 && (
            <div>
              <p className="font-medium mt-2">Events:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.events.map((event, index) => (
                  <li key={index}>{event.description} (Type: {event.type})</li>
                ))}
              </ul>
            </div>
          )}
          {!analyzeRouteResult.traffic_conditions &&
           (!analyzeRouteResult.road_closures || analyzeRouteResult.road_closures.length === 0) &&
           (!analyzeRouteResult.events || analyzeRouteResult.events.length === 0) && (
            <p>No specific incidents or events reported for this route at the moment.</p>
          )}
        </div>
      </div>
    );
  }, [analyzeRouteResult]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError}</span>
          </div>
        )}

        {/* Search Bar and Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
              setGeocodingError('');
              // Hide other forms
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
          <button
            onClick={() => {
              setShowDirectionsForm(!showDirectionsForm);
              setDirectionsError('');
              setDirectionsResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300 shadow"
          >
            {showDirectionsForm ? 'Cancel Directions' : 'Get Directions'}
          </button>
          <button
            onClick={() => {
              setShowNavigationForm(!showNavigationForm);
              setNavigationError('');
              setNavigationResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-300 shadow"
          >
            {showNavigationForm ? 'Cancel Navigation' : 'Start Navigation'}
          </button>
          <button
            onClick={() => {
              setShowSearchAlongRouteForm(!showSearchAlongRouteForm);
              setSearchAlongRouteError('');
              setSearchAlongRouteResults(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowAnalyzeRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors duration-300 shadow"
          >
            {showSearchAlongRouteForm ? 'Cancel Search' : 'Search Along Route'}
          </button>
           <button
            onClick={() => {
              setShowAnalyzeRouteForm(!showAnalyzeRouteForm);
              setAnalyzeRouteError('');
              setAnalyzeRouteResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-300 shadow"
          >
            {showAnalyzeRouteForm ? 'Cancel Analysis' : 'Analyze Route'}
          </button>
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   {/* Add status selection for utility points if you want to manually set initial status */}
                  <div className="md:col-span-2">
                    <label htmlFor="utilityStatus" className="block text-sm font-medium text-text-secondary mb-1">Status</label>
                    <select
                      name="status"
                      value={addFormData.status}
                      onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    >
                      <option value="operational">Operational</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="faulty">Faulty</option>
                    </select>
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Directions Form (Conditional) */}
        {showDirectionsForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Get Directions</h3>
            <form onSubmit={handleGetDirections} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="directionsOrigin" className="block text-sm font-medium text-text-secondary mb-1">Origin (e.g., "MY_LOCATION", "Estate Gate", or an address)</label>
                <input type="text" id="directionsOrigin" value={directionsOrigin} onChange={(e) => setDirectionsOrigin(e.target.value)}
                  placeholder="e.g., MY_LOCATION"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="directionsDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Plot 15B", "Water Pump A", or an address)</label>
                <input type="text" id="directionsDestination" required value={directionsDestination} onChange={(e) => setDirectionsDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="travelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="travelMode" value={directionsTravelMode} onChange={(e) => setDirectionsTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    directionsLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600'
                  }`}
                  disabled={directionsLoading}
                >
                  {directionsLoading ? 'Getting Directions...' : 'Get Directions'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Navigation Form (Conditional) */}
        {showNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Start Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              This will attempt to start live navigation in Google Maps.
            </p>
            <form onSubmit={handleStartNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="navigationDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Estate Office", "Faulty Transformer", or an address)</label>
                <input type="text" id="navigationDestination" required value={navigationDestination} onChange={(e) => setNavigationDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="navigationTravelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="navigationTravelMode" value={navigationTravelMode} onChange={(e) => setNavigationTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    navigationLoading ? 'bg-purple-300 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600'
                  }`}
                  disabled={navigationLoading}
                >
                  {navigationLoading ? 'Starting Navigation...' : 'Start Navigation'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search Along Route Form (Conditional) */}
        {showSearchAlongRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Search Along Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Requires an active route. Please get directions or start navigation first.
            </p>
            <form onSubmit={handleSearchAlongRoute} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="searchAlongRouteQuery" className="block text-sm font-medium text-text-secondary mb-1">Search Query (e.g., "water pump", "gas station", "restaurant")</label>
                <input type="text" id="searchAlongRouteQuery" required value={searchAlongRouteQuery} onChange={(e) => setSearchAlongRouteQuery(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    searchAlongRouteLoading || !currentRouteId ? 'bg-orange-300 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600'
                  }`}
                  disabled={searchAlongRouteLoading || !currentRouteId}
                >
                  {searchAlongRouteLoading ? 'Searching...' : 'Search Along Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {/* Analyze Route Form (Conditional - simplified, just a button) */}
        {showAnalyzeRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Analyze Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Get real-time traffic, road closures, and event information for the active route.
            </p>
            <div className="md:col-span-2">
                <button
                  type="button" // Use type="button" to prevent form submission
                  onClick={handleAnalyzeRoute}
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    analyzeRouteLoading || !currentRouteId ? 'bg-green-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600'
                  }`}
                  disabled={analyzeRouteLoading || !currentRouteId}
                >
                  {analyzeRouteLoading ? 'Analyzing...' : 'Analyze Current Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
          </div>
        )}


        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200 relative">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        utility.status === 'faulty' ? L.icon({
                            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1000/1000676.png',
                            iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32],
                            className: 'filter brightness-75 hue-rotate-180 saturate-150'
                        }) :
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className={`capitalize font-bold ${utility.status === 'faulty' ? 'text-red-600' : utility.status === 'under_maintenance' ? 'text-orange-500' : 'text-green-600'}`}>
                            {utility.status?.replace(/_/g, ' ') || 'N/A'}
                          </span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Markers for Search Along Route Results */}
              {searchAlongRouteResults && searchAlongRouteResults.places && searchAlongRouteResults.places.map((place) => (
                <Marker
                  key={place.id}
                  position={[place.latitude, place.longitude]} // Assuming place object has latitude/longitude
                  icon={L.icon({
                    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684809.png', // Example: a generic pin icon for found places
                    iconSize: [32, 32],
                    iconAnchor: [16, 32],
                    popupAnchor: [0, -32]
                  })}
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">{place.name}</div>
                    <div className="text-sm text-text-secondary">
                      <p>{place.address}</p>
                      {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
                      {place.detourDuration && place.detourDistance && (
                        <p>Detour: {place.detourDuration} ({place.detourDistance})</p>
                      )}
                      {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
                    </div>
                  </Popup>
                </Marker>
              ))}


              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
            {renderRouteOnMap}
            {renderNavigationSummary}
            {renderSearchAlongRouteResults}
            {renderAnalyzeRouteResults} {/* Display analyze route results */}
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;


// server/routes/mapRoutes.js
const express = require('express');
const router = express.Router();
const {
  findDirections,
  startNavigation,
  searchAlongRoute,
  analyzeRoute,
  reportOnNavigation // Import the new controller function
} = require('../controllers/mapController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Route to get directions
router.post('/directions', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), findDirections);

// Route to start navigation
router.post('/navigate', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), startNavigation);

// Route to search along a route
router.post('/search-along-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), searchAlongRoute);

// Route to analyze an existing route
router.post('/analyze-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), analyzeRoute);

// Route to report on ongoing navigation
router.post('/report-on-navigation', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), reportOnNavigation); // Add this line

module.exports = router;



// server/controllers/mapController.js
const maps_navigation = require('@googlemaps/maps-navigation');

// ... (existing findDirections, startNavigation, searchAlongRoute, analyzeRoute exports) ...

// @desc    Report on ongoing navigation (e.g., incident, traffic, road closure)
// @route   POST /api/map/report-on-navigation
// @access  Private (estate_manager, maintenance_staff, resident)
exports.reportOnNavigation = async (req, res, next) => {
  const { routeId, event_type, description, latitude, longitude } = req.body;

  if (!routeId) {
    return res.status(400).json({ message: 'A route ID is required to report on navigation.' });
  }
  if (!event_type || !description) {
    return res.status(400).json({ message: 'Event type and description are required for the report.' });
  }

  try {
    const options = {
      route_id: routeId,
      event_type: event_type,
      description: description,
    };

    // Optionally add location if provided
    if (latitude != null && longitude != null) {
      options.location = { latitude, longitude };
    }

    // Call the maps_navigation tool's report_on_navigation function
    const reportResult = await maps_navigation.report_on_navigation(options);

    if (typeof reportResult === 'string' && reportResult.includes('Error')) {
      // Handle tool errors (e.g., "Invalid route ID", "Failed to report")
      return res.status(400).json({ message: reportResult });
    }

    res.json(reportResult); // This will typically return a success message or confirmation
  } catch (error) {
    console.error('Error reporting on navigation:', error);
    next(error);
  }
};



import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15;

// Socket.IO server URL (your backend URL)
const SOCKET_SERVER_URL = process.env.NODE_ENV === 'production'
  ? window.location.origin
  : 'http://localhost:5000';

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedUtilityType, setSelectedUtilityType] = useState('all');

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  // States for Directions/Routing
  const [showDirectionsForm, setShowDirectionsForm] = useState(false);
  const [directionsOrigin, setDirectionsOrigin] = useState('');
  const [directionsDestination, setDirectionsDestination] = useState('');
  const [directionsTravelMode, setDirectionsTravelMode] = useState('driving');
  const [directionsResult, setDirectionsResult] = useState(null); // Stores the route data from API
  const [directionsError, setDirectionsError] = useState('');
  const [directionsLoading, setDirectionsLoading] = useState(false);

  // States for Navigation
  const [showNavigationForm, setShowNavigationForm] = useState(false);
  const [navigationDestination, setNavigationDestination] = useState('');
  const [navigationTravelMode, setNavigationTravelMode] = useState('driving');
  const [navigationResult, setNavigationResult] = useState(null);
  const [navigationError, setNavigationError] = useState('');
  const [navigationLoading, setNavigationLoading] = useState(false);

  // State for Search Along Route
  const [showSearchAlongRouteForm, setShowSearchAlongRouteForm] = useState(false);
  const [searchAlongRouteQuery, setSearchAlongRouteQuery] = useState('');
  const [searchAlongRouteResults, setSearchAlongRouteResults] = useState(null); // Stores places found along route
  const [searchAlongRouteError, setSearchAlongRouteError] = useState('');
  const [searchAlongRouteLoading, setSearchAlongRouteLoading] = useState(false);

  // State for Analyze Route
  const [showAnalyzeRouteForm, setShowAnalyzeRouteForm] = useState(false);
  const [analyzeRouteResult, setAnalyzeRouteResult] = useState(null);
  const [analyzeRouteError, setAnalyzeRouteError] = useState('');
  const [analyzeRouteLoading, setAnalyzeRouteLoading] = useState(false);

  // State for Report on Navigation
  const [showReportOnNavigationForm, setShowReportOnNavigationForm] = useState(false);
  const [reportOnNavigationData, setReportOnNavigationData] = useState({
    eventType: '',
    description: '',
    latitude: '',
    longitude: '',
  });
  const [reportOnNavigationResult, setReportOnNavigationResult] = useState(null); // Success/confirmation message
  const [reportOnNavigationError, setReportOnNavigationError] = useState('');
  const [reportOnNavigationLoading, setReportOnNavigationLoading] = useState(false);


  const [currentRouteId, setCurrentRouteId] = useState(null); // Stores the routeId from last directions/navigation


  const mapRef = useRef();

  // Fetch initial map data
  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const propertiesRes = await api.get('/properties/public');
      setProperties(propertiesRes.data);

      const utilityRes = await api.get('/api/utilities/public');
      setUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMapData();

    // Setup WebSocket connection
    const socket = io(SOCKET_SERVER_URL);

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('utilityStatusUpdate', (updatedUtility) => {
      console.log('Received real-time utility update:', updatedUtility);
      setUtilityPoints(prevUtilityPoints =>
        prevUtilityPoints.map(point =>
          point._id === updatedUtility._id ? { ...point, status: updatedUtility.status } : point
        )
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.disconnect();
    };
  }, [fetchMapData]);

  // Derived state for filtered items based on search and layer control
  const filteredMapItems = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();

    const propertiesToShow = showProperties
      ? properties.filter(p => {
          const matchesQuery = !searchQuery ||
            p.address.toLowerCase().includes(lowerCaseQuery) ||
            p.type.toLowerCase().includes(lowerCaseQuery) ||
            p.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedPropertyType === 'all' || p.type === selectedPropertyType;
          return matchesQuery && matchesType;
        })
      : [];

    const utilitiesToShow = showUtilities
      ? utilityPoints.filter(u => {
          const matchesQuery = !searchQuery ||
            u.name.toLowerCase().includes(lowerCaseQuery) ||
            u.type.toLowerCase().includes(lowerCaseQuery) ||
            u.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedUtilityType === 'all' || u.type === selectedUtilityType;
          return matchesQuery && matchesType;
        })
      : [];

    return { properties: propertiesToShow, utilities: utilitiesToShow };
  }, [searchQuery, properties, utilityPoints, showProperties, showUtilities, selectedPropertyType, selectedUtilityType]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setReportOnNavigationData(prev => ({ // Set location for report if map is clicked
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleReportFormChange = (e) => {
    const { name, value } = e.target;
    setReportOnNavigationData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      setReportOnNavigationData(prev => ({ // Set location for report if address is geocoded
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
      setReportOnNavigationData(prev => ({ ...prev, latitude: '', longitude: '' })); // Clear report location too
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: addFormData.status,
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData();
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type));
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type));
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  // Handle Directions Submission
  const handleGetDirections = async (e) => {
    e.preventDefault();
    setDirectionsLoading(true);
    setDirectionsError('');
    setDirectionsResult(null);
    setNavigationResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null); // Clear report result
    setReportOnNavigationError(''); // Clear report error

    if (!directionsDestination) {
      setDirectionsError('Destination is required for directions.');
      setDirectionsLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/directions', {
        origin: directionsOrigin || 'MY_LOCATION',
        destination: directionsDestination,
        travelMode: directionsTravelMode,
      }, config);

      setDirectionsResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
      } else {
        setCurrentRouteId(null);
      }

    } catch (err) {
      console.error('Error getting directions:', err.response?.data?.message || err.message);
      setDirectionsError(err.response?.data?.message || err.message || 'Failed to get directions. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
    } finally {
      setDirectionsLoading(false);
    }
  };

  // Handle Navigation Submission
  const handleStartNavigation = async (e) => {
    e.preventDefault();
    setNavigationLoading(true);
    setNavigationError('');
    setNavigationResult(null);
    setDirectionsResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null); // Clear report result
    setReportOnNavigationError(''); // Clear report error

    if (!navigationDestination) {
      setNavigationError('Destination is required to start navigation.');
      setNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/navigate', {
        destination: navigationDestination,
        travelMode: navigationTravelMode,
      }, config);

      setNavigationResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
      } else {
        setCurrentRouteId(null);
      }

      if (response.data.mapUrl) {
        window.open(response.data.mapUrl, '_blank');
      } else if (response.data.routes && response.data.routes.length > 0 && response.data.routes[0].url) {
         window.open(response.data.routes[0].url, '_blank');
      } else {
          setNavigationError('Navigation started, but no map URL provided. Check Google Maps directly.');
      }

    } catch (err) {
      console.error('Error starting navigation:', err.response?.data?.message || err.message);
      setNavigationError(err.response?.data?.message || err.message || 'Failed to start navigation. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
    } finally {
      setNavigationLoading(false);
    }
  };

  // Handle Search Along Route Submission
  const handleSearchAlongRoute = async (e) => {
    e.preventDefault();
    setSearchAlongRouteLoading(true);
    setSearchAlongRouteError('');
    setSearchAlongRouteResults(null);
    setReportOnNavigationResult(null); // Clear report result
    setReportOnNavigationError(''); // Clear report error

    if (!searchAlongRouteQuery) {
      setSearchAlongRouteError('Search query is required.');
      setSearchAlongRouteLoading(false);
      return;
    }
    if (!currentRouteId) {
      setSearchAlongRouteError('No active route found. Please get directions or start navigation first.');
      setSearchAlongRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/search-along-route', {
        query: searchAlongRouteQuery,
        routeId: currentRouteId,
      }, config);

      setSearchAlongRouteResults(response.data);

    } catch (err) {
      console.error('Error searching along route:', err.response?.data?.message || err.message);
      setSearchAlongRouteError(err.response?.data?.message || err.message || 'Failed to search along route. Ensure a route is active.');
    } finally {
      setSearchAlongRouteLoading(false);
    }
  };

  // Handle Analyze Route Submission
  const handleAnalyzeRoute = async () => {
    setAnalyzeRouteLoading(true);
    setAnalyzeRouteError('');
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null); // Clear report result
    setReportOnNavigationError(''); // Clear report error

    if (!currentRouteId) {
      setAnalyzeRouteError('No active route found to analyze. Please get directions or start navigation first.');
      setAnalyzeRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/analyze-route', {
        routeId: currentRouteId,
      }, config);

      setAnalyzeRouteResult(response.data);

    } catch (err) {
      console.error('Error analyzing route:', err.response?.data?.message || err.message);
      setAnalyzeRouteError(err.response?.data?.message || err.message || 'Failed to analyze route. Ensure a route is active.');
    } finally {
      setAnalyzeRouteLoading(false);
    }
  };

  // Handle Report on Navigation Submission
  const handleReportOnNavigation = async (e) => {
    e.preventDefault();
    setReportOnNavigationLoading(true);
    setReportOnNavigationError('');
    setReportOnNavigationResult(null);

    if (!currentRouteId) {
      setReportOnNavigationError('No active route found to report on. Please get directions or start navigation first.');
      setReportOnNavigationLoading(false);
      return;
    }
    if (!reportOnNavigationData.eventType || !reportOnNavigationData.description) {
      setReportOnNavigationError('Event Type and Description are required.');
      setReportOnNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const payload = {
        routeId: currentRouteId,
        event_type: reportOnNavigationData.eventType,
        description: reportOnNavigationData.description,
      };

      // Only add location if both latitude and longitude are provided
      if (reportOnNavigationData.latitude && reportOnNavigationData.longitude) {
        payload.latitude = parseFloat(reportOnNavigationData.latitude);
        payload.longitude = parseFloat(reportOnNavigationData.longitude);
      }

      const response = await api.post('/api/map/report-on-navigation', payload, config);

      setReportOnNavigationResult(response.data);
      // Optionally clear form after successful report
      setReportOnNavigationData({ eventType: '', description: '', latitude: '', longitude: '' });

    } catch (err) {
      console.error('Error reporting on navigation:', err.response?.data?.message || err.message);
      setReportOnNavigationError(err.response?.data?.message || err.message || 'Failed to report incident. Please try again.');
    } finally {
      setReportOnNavigationLoading(false);
    }
  };


  // Function to render the route on the map using GeoJSON (if available from API)
  const renderRouteOnMap = useMemo(() => {
    if (!directionsResult || !directionsResult.routes || directionsResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Route Summary</h3>
        {directionsResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Distance:</strong> {route.distance}</p>
            <p><strong>Duration:</strong> {route.duration}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Google Maps</a></p>
          </div>
        ))}
      </div>
    );
  }, [directionsResult]);

  // Render navigation result summary (optional, as navigation typically redirects)
  const renderNavigationSummary = useMemo(() => {
    if (!navigationResult || !navigationResult.routes || navigationResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Navigation Started!</h3>
        {navigationResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Destination:</strong> {route.endAddress}</p>
            <p><strong>Estimated Duration:</strong> {route.duration}</p>
            <p><strong>Estimated Distance:</strong> {route.distance}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p className="mt-2 text-green-600 font-medium">Redirecting to Google Maps...</p>
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Click here if not redirected</a></p>
          </div>
        ))}
      </div>
    );
  }, [navigationResult]);

  // Render search along route results
  const renderSearchAlongRouteResults = useMemo(() => {
    if (!searchAlongRouteResults || !searchAlongRouteResults.places || searchAlongRouteResults.places.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-xs">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Places Along Route ({searchAlongRouteResults.query})</h3>
        {searchAlongRouteResults.places.map((place, index) => (
          <div key={place.id || index} className="text-sm text-text-secondary mb-3 border-b pb-2 last:border-b-0 last:pb-0">
            <p className="font-medium text-text-DEFAULT">{place.name}</p>
            <p>{place.address}</p>
            {searchAlongRouteResults.detours && searchAlongRouteResults.detours[index] && (
              <p>Detour: {searchAlongRouteResults.detours[index].detourDuration} ({searchAlongRouteResults.detours[index].detourDistance})</p>
            )}
            {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
            {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
          </div>
        ))}
      </div>
    );
  }, [searchAlongRouteResults]);

  // Render analyze route results
  const renderAnalyzeRouteResults = useMemo(() => {
    if (!analyzeRouteResult) {
      return null;
    }

    return (
      <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-sm">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Route Analysis</h3>
        <div className="text-sm text-text-secondary">
          {analyzeRouteResult.traffic_conditions && (
            <p><strong>Traffic:</strong> {analyzeRouteResult.traffic_conditions}</p>
          )}
          {analyzeRouteResult.road_closures && analyzeRouteResult.road_closures.length > 0 && (
            <div>
              <p className="font-medium mt-2">Road Closures:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.road_closures.map((closure, index) => (
                  <li key={index}>{closure.description} (Impact: {closure.impact})</li>
                ))}
              </ul>
            </div>
          )}
          {analyzeRouteResult.events && analyzeRouteResult.events.length > 0 && (
            <div>
              <p className="font-medium mt-2">Events:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.events.map((event, index) => (
                  <li key={index}>{event.description} (Type: {event.type})</li>
                ))}
              </ul>
            </div>
          )}
          {!analyzeRouteResult.traffic_conditions &&
           (!analyzeRouteResult.road_closures || analyzeRouteResult.road_closures.length === 0) &&
           (!analyzeRouteResult.events || analyzeRouteResult.events.length === 0) && (
            <p>No specific incidents or events reported for this route at the moment.</p>
          )}
        </div>
      </div>
    );
  }, [analyzeRouteResult]);

  // Render report on navigation results (simple confirmation)
  const renderReportOnNavigationResult = useMemo(() => {
    if (!reportOnNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Report Submitted Successfully!</p>
        <p className="text-sm">Confirmation: {reportOnNavigationResult.status || 'Report received.'}</p>
      </div>
    );
  }, [reportOnNavigationResult]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError || reportOnNavigationError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError || reportOnNavigationError}</span>
          </div>
        )}

        {/* Search Bar and Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
              setGeocodingError('');
              // Hide other forms
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
          <button
            onClick={() => {
              setShowDirectionsForm(!showDirectionsForm);
              setDirectionsError('');
              setDirectionsResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300 shadow"
          >
            {showDirectionsForm ? 'Cancel Directions' : 'Get Directions'}
          </button>
          <button
            onClick={() => {
              setShowNavigationForm(!showNavigationForm);
              setNavigationError('');
              setNavigationResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-300 shadow"
          >
            {showNavigationForm ? 'Cancel Navigation' : 'Start Navigation'}
          </button>
          <button
            onClick={() => {
              setShowSearchAlongRouteForm(!showSearchAlongRouteForm);
              setSearchAlongRouteError('');
              setSearchAlongRouteResults(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors duration-300 shadow"
          >
            {showSearchAlongRouteForm ? 'Cancel Search' : 'Search Along Route'}
          </button>
           <button
            onClick={() => {
              setShowAnalyzeRouteForm(!showAnalyzeRouteForm);
              setAnalyzeRouteError('');
              setAnalyzeRouteResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowReportOnNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-300 shadow"
          >
            {showAnalyzeRouteForm ? 'Cancel Analysis' : 'Analyze Route'}
          </button>
          <button
            onClick={() => {
              setShowReportOnNavigationForm(!showReportOnNavigationForm);
              setReportOnNavigationError('');
              setReportOnNavigationResult(null);
              setReportOnNavigationData({ eventType: '', description: '', latitude: '', longitude: '' }); // Reset form data
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-300 shadow"
          >
            {showReportOnNavigationForm ? 'Cancel Report' : 'Report Incident'}
          </button>
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   {/* Add status selection for utility points if you want to manually set initial status */}
                  <div className="md:col-span-2">
                    <label htmlFor="utilityStatus" className="block text-sm font-medium text-text-secondary mb-1">Status</label>
                    <select
                      name="status"
                      value={addFormData.status}
                      onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    >
                      <option value="operational">Operational</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="faulty">Faulty</option>
                    </select>
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Directions Form (Conditional) */}
        {showDirectionsForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Get Directions</h3>
            <form onSubmit={handleGetDirections} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="directionsOrigin" className="block text-sm font-medium text-text-secondary mb-1">Origin (e.g., "MY_LOCATION", "Estate Gate", or an address)</label>
                <input type="text" id="directionsOrigin" value={directionsOrigin} onChange={(e) => setDirectionsOrigin(e.target.value)}
                  placeholder="e.g., MY_LOCATION"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="directionsDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Plot 15B", "Water Pump A", or an address)</label>
                <input type="text" id="directionsDestination" required value={directionsDestination} onChange={(e) => setDirectionsDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="travelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="travelMode" value={directionsTravelMode} onChange={(e) => setDirectionsTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    directionsLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600'
                  }`}
                  disabled={directionsLoading}
                >
                  {directionsLoading ? 'Getting Directions...' : 'Get Directions'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Navigation Form (Conditional) */}
        {showNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Start Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              This will attempt to start live navigation in Google Maps.
            </p>
            <form onSubmit={handleStartNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="navigationDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Estate Office", "Faulty Transformer", or an address)</label>
                <input type="text" id="navigationDestination" required value={navigationDestination} onChange={(e) => setNavigationDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="navigationTravelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="navigationTravelMode" value={navigationTravelMode} onChange={(e) => setNavigationTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    navigationLoading ? 'bg-purple-300 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600'
                  }`}
                  disabled={navigationLoading}
                >
                  {navigationLoading ? 'Starting Navigation...' : 'Start Navigation'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search Along Route Form (Conditional) */}
        {showSearchAlongRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Search Along Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Requires an active route. Please get directions or start navigation first.
            </p>
            <form onSubmit={handleSearchAlongRoute} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="searchAlongRouteQuery" className="block text-sm font-medium text-text-secondary mb-1">Search Query (e.g., "water pump", "gas station", "restaurant")</label>
                <input type="text" id="searchAlongRouteQuery" required value={searchAlongRouteQuery} onChange={(e) => setSearchAlongRouteQuery(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    searchAlongRouteLoading || !currentRouteId ? 'bg-orange-300 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600'
                  }`}
                  disabled={searchAlongRouteLoading || !currentRouteId}
                >
                  {searchAlongRouteLoading ? 'Searching...' : 'Search Along Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {/* Analyze Route Form (Conditional - simplified, just a button) */}
        {showAnalyzeRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Analyze Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Get real-time traffic, road closures, and event information for the active route.
            </p>
            <div className="md:col-span-2">
                <button
                  type="button" // Use type="button" to prevent form submission
                  onClick={handleAnalyzeRoute}
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    analyzeRouteLoading || !currentRouteId ? 'bg-green-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600'
                  }`}
                  disabled={analyzeRouteLoading || !currentRouteId}
                >
                  {analyzeRouteLoading ? 'Analyzing...' : 'Analyze Current Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
          </div>
        )}

        {/* Report on Navigation Form (Conditional) */}
        {showReportOnNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Report Incident on Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Report an event or issue along the currently active route.
            </p>
            <form onSubmit={handleReportOnNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="eventType" className="block text-sm font-medium text-text-secondary mb-1">Event Type</label>
                <select id="eventType" name="eventType" required value={reportOnNavigationData.eventType} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="">Select Event Type</option>
                  <option value="traffic_jam">Traffic Jam</option>
                  <option value="road_closure">Road Closure</option>
                  <option value="accident">Accident</option>
                  <option value="construction">Construction</option>
                  <option value="hazard">Hazard</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-text-secondary mb-1">Description</label>
                <textarea id="description" name="description" required value={reportOnNavigationData.description} onChange={handleReportFormChange}
                  rows="3"
                  placeholder="Briefly describe the incident (e.g., 'Heavy traffic near market', 'Pothole on main road')"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                ></textarea>
              </div>
              {/* Optional: Location fields for the report */}
              <p className="md:col-span-2 text-sm text-text-secondary mb-1">
                (Optional) Click on the map to set the precise location of the incident, or manually enter coordinates.
              </p>
              <div>
                <label htmlFor="reportLatitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" id="reportLatitude" name="latitude" value={reportOnNavigationData.latitude} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="reportLongitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" id="reportLongitude" name="longitude" value={reportOnNavigationData.longitude} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    reportOnNavigationLoading || !currentRouteId ? 'bg-red-300 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600'
                  }`}
                  disabled={reportOnNavigationLoading || !currentRouteId}
                >
                  {reportOnNavigationLoading ? 'Reporting...' : 'Submit Report'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200 relative">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        utility.status === 'faulty' ? L.icon({
                            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1000/1000676.png',
                            iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32],
                            className: 'filter brightness-75 hue-rotate-180 saturate-150'
                        }) :
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className={`capitalize font-bold ${utility.status === 'faulty' ? 'text-red-600' : utility.status === 'under_maintenance' ? 'text-orange-500' : 'text-green-600'}`}>
                            {utility.status?.replace(/_/g, ' ') || 'N/A'}
                          </span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Markers for Search Along Route Results */}
              {searchAlongRouteResults && searchAlongRouteResults.places && searchAlongRouteResults.places.map((place) => (
                <Marker
                  key={place.id}
                  position={[place.latitude, place.longitude]} // Assuming place object has latitude/longitude
                  icon={L.icon({
                    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684809.png', // Example: a generic pin icon for found places
                    iconSize: [32, 32],
                    iconAnchor: [16, 32],
                    popupAnchor: [0, -32]
                  })}
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">{place.name}</div>
                    <div className="text-sm text-text-secondary">
                      <p>{place.address}</p>
                      {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
                      {place.detourDuration && place.detourDistance && (
                        <p>Detour: {place.detourDuration} ({place.detourDistance})</p>
                      )}
                      {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
                    </div>
                  </Popup>
                </Marker>
              ))}


              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
              {showReportOnNavigationForm && <LocationMarker onMapClick={handleMapClick} />} {/* Allow map clicks to set report location */}
            </MapContainer>
            {renderRouteOnMap}
            {renderNavigationSummary}
            {renderSearchAlongRouteResults}
            {renderAnalyzeRouteResults}
            {renderReportOnNavigationResult} {/* Display report confirmation */}
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;



// server/routes/mapRoutes.js
const express = require('express');
const router = express.Router();
const {
  findDirections,
  startNavigation,
  searchAlongRoute,
  analyzeRoute,
  reportOnNavigation,
  updateNavigation // Import the new controller function
} = require('../controllers/mapController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Route to get directions
router.post('/directions', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), findDirections);

// Route to start navigation
router.post('/navigate', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), startNavigation);

// Route to search along a route
router.post('/search-along-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), searchAlongRoute);

// Route to analyze an existing route
router.post('/analyze-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), analyzeRoute);

// Route to report on ongoing navigation
router.post('/report-on-navigation', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), reportOnNavigation);

// Route to update ongoing navigation
router.post('/update-navigation', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), updateNavigation); // Add this line

module.exports = router;



// server/controllers/mapController.js
const maps_navigation = require('@googlemaps/maps-navigation');

// ... (existing findDirections, startNavigation, searchAlongRoute, analyzeRoute, reportOnNavigation exports) ...

// @desc    Update an ongoing navigation session
// @route   POST /api/map/update-navigation
// @access  Private (estate_manager, maintenance_staff, resident)
exports.updateNavigation = async (req, res, next) => {
  const {
    routeId,
    traffic_conditions,
    road_closures,
    events,
    current_location
  } = req.body; // current_location should be {latitude, longitude}

  if (!routeId) {
    return res.status(400).json({ message: 'A route ID is required to update navigation.' });
  }

  try {
    const options = {
      route_id: routeId,
    };

    if (traffic_conditions) {
      options.traffic_conditions = traffic_conditions;
    }
    if (road_closures && road_closures.length > 0) {
      // Assuming road_closures is an array of strings or objects.
      // For simplicity, we'll pass it as is. In a real scenario, you might parse/validate this more.
      options.road_closures = road_closures;
    }
    if (events && events.length > 0) {
      // Assuming events is an array of strings or objects.
      options.events = events;
    }
    if (current_location && current_location.latitude != null && current_location.longitude != null) {
      options.current_location = current_location;
    }

    // Call the maps_navigation tool's update_navigation function
    const updateResult = await maps_navigation.update_navigation(options);

    if (typeof updateResult === 'string' && updateResult.includes('Error')) {
      // Handle tool errors (e.g., "Invalid route ID", "Failed to update")
      return res.status(400).json({ message: updateResult });
    }

    res.json(updateResult); // This will typically return a success message or updated status
  } catch (error) {
    console.error('Error updating navigation:', error);
    next(error);
  }
};



import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15;

// Socket.IO server URL (your backend URL)
const SOCKET_SERVER_URL = process.env.NODE_ENV === 'production'
  ? window.location.origin
  : 'http://localhost:5000';

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedUtilityType, setSelectedUtilityType] = useState('all');

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  // States for Directions/Routing
  const [showDirectionsForm, setShowDirectionsForm] = useState(false);
  const [directionsOrigin, setDirectionsOrigin] = useState('');
  const [directionsDestination, setDirectionsDestination] = useState('');
  const [directionsTravelMode, setDirectionsTravelMode] = useState('driving');
  const [directionsResult, setDirectionsResult] = useState(null); // Stores the route data from API
  const [directionsError, setDirectionsError] = useState('');
  const [directionsLoading, setDirectionsLoading] = useState(false);

  // States for Navigation
  const [showNavigationForm, setShowNavigationForm] = useState(false);
  const [navigationDestination, setNavigationDestination] = useState('');
  const [navigationTravelMode, setNavigationTravelMode] = useState('driving');
  const [navigationResult, setNavigationResult] = useState(null);
  const [navigationError, setNavigationError] = useState('');
  const [navigationLoading, setNavigationLoading] = useState(false);

  // State for Search Along Route
  const [showSearchAlongRouteForm, setShowSearchAlongRouteForm] = useState(false);
  const [searchAlongRouteQuery, setSearchAlongRouteQuery] = useState('');
  const [searchAlongRouteResults, setSearchAlongRouteResults] = useState(null); // Stores places found along route
  const [searchAlongRouteError, setSearchAlongRouteError] = useState('');
  const [searchAlongRouteLoading, setSearchAlongRouteLoading] = useState(false);

  // State for Analyze Route
  const [showAnalyzeRouteForm, setShowAnalyzeRouteForm] = useState(false);
  const [analyzeRouteResult, setAnalyzeRouteResult] = useState(null);
  const [analyzeRouteError, setAnalyzeRouteError] = useState('');
  const [analyzeRouteLoading, setAnalyzeRouteLoading] = useState(false);

  // State for Report on Navigation
  const [showReportOnNavigationForm, setShowReportOnNavigationForm] = useState(false);
  const [reportOnNavigationData, setReportOnNavigationData] = useState({
    eventType: '',
    description: '',
    latitude: '',
    longitude: '',
  });
  const [reportOnNavigationResult, setReportOnNavigationResult] = useState(null); // Success/confirmation message
  const [reportOnNavigationError, setReportOnNavigationError] = useState('');
  const [reportOnNavigationLoading, setReportOnNavigationLoading] = useState(false);

  // State for Update Navigation
  const [showUpdateNavigationForm, setShowUpdateNavigationForm] = useState(false);
  const [updateNavigationData, setUpdateNavigationData] = useState({
    trafficConditions: '',
    roadClosures: '', // Storing as string for simplicity, would be array of objects in full implementation
    events: '', // Storing as string for simplicity, would be array of objects in full implementation
    latitude: '',
    longitude: '',
  });
  const [updateNavigationResult, setUpdateNavigationResult] = useState(null);
  const [updateNavigationError, setUpdateNavigationError] = useState('');
  const [updateNavigationLoading, setUpdateNavigationLoading] = useState(false);


  const [currentRouteId, setCurrentRouteId] = useState(null); // Stores the routeId from last directions/navigation


  const mapRef = useRef();

  // Fetch initial map data
  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const propertiesRes = await api.get('/properties/public');
      setProperties(propertiesRes.data);

      const utilityRes = await api.get('/api/utilities/public');
      setUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMapData();

    // Setup WebSocket connection
    const socket = io(SOCKET_SERVER_URL);

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('utilityStatusUpdate', (updatedUtility) => {
      console.log('Received real-time utility update:', updatedUtility);
      setUtilityPoints(prevUtilityPoints =>
        prevUtilityPoints.map(point =>
          point._id === updatedUtility._id ? { ...point, status: updatedUtility.status } : point
        )
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.disconnect();
    };
  }, [fetchMapData]);

  // Derived state for filtered items based on search and layer control
  const filteredMapItems = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();

    const propertiesToShow = showProperties
      ? properties.filter(p => {
          const matchesQuery = !searchQuery ||
            p.address.toLowerCase().includes(lowerCaseQuery) ||
            p.type.toLowerCase().includes(lowerCaseQuery) ||
            p.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedPropertyType === 'all' || p.type === selectedPropertyType;
          return matchesQuery && matchesType;
        })
      : [];

    const utilitiesToShow = showUtilities
      ? utilityPoints.filter(u => {
          const matchesQuery = !searchQuery ||
            u.name.toLowerCase().includes(lowerCaseQuery) ||
            u.type.toLowerCase().includes(lowerCaseQuery) ||
            u.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedUtilityType === 'all' || u.type === selectedUtilityType;
          return matchesQuery && matchesType;
        })
      : [];

    return { properties: propertiesToShow, utilities: utilitiesToShow };
  }, [searchQuery, properties, utilityPoints, showProperties, showUtilities, selectedPropertyType, selectedUtilityType]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setReportOnNavigationData(prev => ({ // Set location for report if map is clicked
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setUpdateNavigationData(prev => ({ // Set location for update if map is clicked
        ...prev,
        latitude: latlng.lat,
        longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleReportFormChange = (e) => {
    const { name, value } = e.target;
    setReportOnNavigationData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUpdateFormChange = (e) => {
    const { name, value } = e.target;
    setUpdateNavigationData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      setReportOnNavigationData(prev => ({ // Set location for report if address is geocoded
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      setUpdateNavigationData(prev => ({ // Set location for update if address is geocoded
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
      setReportOnNavigationData(prev => ({ ...prev, latitude: '', longitude: '' })); // Clear report location too
      setUpdateNavigationData(prev => ({ ...prev, latitude: '', longitude: '' })); // Clear update location too
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: addFormData.status,
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData();
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type));
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type));
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  // Handle Directions Submission
  const handleGetDirections = async (e) => {
    e.preventDefault();
    setDirectionsLoading(true);
    setDirectionsError('');
    setDirectionsResult(null);
    setNavigationResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null); // Clear update result
    setUpdateNavigationError(''); // Clear update error

    if (!directionsDestination) {
      setDirectionsError('Destination is required for directions.');
      setDirectionsLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/directions', {
        origin: directionsOrigin || 'MY_LOCATION',
        destination: directionsDestination,
        travelMode: directionsTravelMode,
      }, config);

      setDirectionsResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
      } else {
        setCurrentRouteId(null);
      }

    } catch (err) {
      console.error('Error getting directions:', err.response?.data?.message || err.message);
      setDirectionsError(err.response?.data?.message || err.message || 'Failed to get directions. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
    } finally {
      setDirectionsLoading(false);
    }
  };

  // Handle Navigation Submission
  const handleStartNavigation = async (e) => {
    e.preventDefault();
    setNavigationLoading(true);
    setNavigationError('');
    setNavigationResult(null);
    setDirectionsResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null); // Clear update result
    setUpdateNavigationError(''); // Clear update error

    if (!navigationDestination) {
      setNavigationError('Destination is required to start navigation.');
      setNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/navigate', {
        destination: navigationDestination,
        travelMode: navigationTravelMode,
      }, config);

      setNavigationResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
      } else {
        setCurrentRouteId(null);
      }

      if (response.data.mapUrl) {
        window.open(response.data.mapUrl, '_blank');
      } else if (response.data.routes && response.data.routes.length > 0 && response.data.routes[0].url) {
         window.open(response.data.routes[0].url, '_blank');
      } else {
          setNavigationError('Navigation started, but no map URL provided. Check Google Maps directly.');
      }

    } catch (err) {
      console.error('Error starting navigation:', err.response?.data?.message || err.message);
      setNavigationError(err.response?.data?.message || err.message || 'Failed to start navigation. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
    } finally {
      setNavigationLoading(false);
    }
  };

  // Handle Search Along Route Submission
  const handleSearchAlongRoute = async (e) => {
    e.preventDefault();
    setSearchAlongRouteLoading(true);
    setSearchAlongRouteError('');
    setSearchAlongRouteResults(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null); // Clear update result
    setUpdateNavigationError(''); // Clear update error

    if (!searchAlongRouteQuery) {
      setSearchAlongRouteError('Search query is required.');
      setSearchAlongRouteLoading(false);
      return;
    }
    if (!currentRouteId) {
      setSearchAlongRouteError('No active route found. Please get directions or start navigation first.');
      setSearchAlongRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/search-along-route', {
        query: searchAlongRouteQuery,
        routeId: currentRouteId,
      }, config);

      setSearchAlongRouteResults(response.data);

    } catch (err) {
      console.error('Error searching along route:', err.response?.data?.message || err.message);
      setSearchAlongRouteError(err.response?.data?.message || err.message || 'Failed to search along route. Ensure a route is active.');
    } finally {
      setSearchAlongRouteLoading(false);
    }
  };

  // Handle Analyze Route Submission
  const handleAnalyzeRoute = async () => {
    setAnalyzeRouteLoading(true);
    setAnalyzeRouteError('');
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null); // Clear update result
    setUpdateNavigationError(''); // Clear update error

    if (!currentRouteId) {
      setAnalyzeRouteError('No active route found to analyze. Please get directions or start navigation first.');
      setAnalyzeRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/analyze-route', {
        routeId: currentRouteId,
      }, config);

      setAnalyzeRouteResult(response.data);

    } catch (err) {
      console.error('Error analyzing route:', err.response?.data?.message || err.message);
      setAnalyzeRouteError(err.response?.data?.message || err.message || 'Failed to analyze route. Ensure a route is active.');
    } finally {
      setAnalyzeRouteLoading(false);
    }
  };

  // Handle Report on Navigation Submission
  const handleReportOnNavigation = async (e) => {
    e.preventDefault();
    setReportOnNavigationLoading(true);
    setReportOnNavigationError('');
    setReportOnNavigationResult(null);
    setUpdateNavigationResult(null); // Clear update result
    setUpdateNavigationError(''); // Clear update error

    if (!currentRouteId) {
      setReportOnNavigationError('No active route found to report on. Please get directions or start navigation first.');
      setReportOnNavigationLoading(false);
      return;
    }
    if (!reportOnNavigationData.eventType || !reportOnNavigationData.description) {
      setReportOnNavigationError('Event Type and Description are required.');
      setReportOnNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const payload = {
        routeId: currentRouteId,
        event_type: reportOnNavigationData.eventType,
        description: reportOnNavigationData.description,
      };

      // Only add location if both latitude and longitude are provided
      if (reportOnNavigationData.latitude && reportOnNavigationData.longitude) {
        payload.latitude = parseFloat(reportOnNavigationData.latitude);
        payload.longitude = parseFloat(reportOnNavigationData.longitude);
      }

      const response = await api.post('/api/map/report-on-navigation', payload, config);

      setReportOnNavigationResult(response.data);
      // Optionally clear form after successful report
      setReportOnNavigationData({ eventType: '', description: '', latitude: '', longitude: '' });

    } catch (err) {
      console.error('Error reporting on navigation:', err.response?.data?.message || err.message);
      setReportOnNavigationError(err.response?.data?.message || err.message || 'Failed to report incident. Please try again.');
    } finally {
      setReportOnNavigationLoading(false);
    }
  };

  // Handle Update Navigation Submission
  const handleUpdateNavigation = async (e) => {
    e.preventDefault();
    setUpdateNavigationLoading(true);
    setUpdateNavigationError('');
    setUpdateNavigationResult(null);
    setReportOnNavigationResult(null); // Clear report result
    setReportOnNavigationError(''); // Clear report error

    if (!currentRouteId) {
      setUpdateNavigationError('No active route found to update. Please get directions or start navigation first.');
      setUpdateNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const payload = {
        routeId: currentRouteId,
      };

      if (updateNavigationData.trafficConditions) {
        payload.traffic_conditions = updateNavigationData.trafficConditions;
      }
      // For road_closures and events, assuming comma-separated string for simplicity
      // In a real app, you'd likely use a more structured input (e.g., array of objects)
      if (updateNavigationData.roadClosures) {
        payload.road_closures = updateNavigationData.roadClosures.split(',').map(item => item.trim());
      }
      if (updateNavigationData.events) {
        payload.events = updateNavigationData.events.split(',').map(item => item.trim());
      }
      // Only add location if both latitude and longitude are provided
      if (updateNavigationData.latitude && updateNavigationData.longitude) {
        payload.current_location = {
          latitude: parseFloat(updateNavigationData.latitude),
          longitude: parseFloat(updateNavigationData.longitude),
        };
      }

      const response = await api.post('/api/map/update-navigation', payload, config);

      setUpdateNavigationResult(response.data);
      // Optionally clear form after successful update, or keep data to show what was sent
      // setUpdateNavigationData({ trafficConditions: '', roadClosures: '', events: '', latitude: '', longitude: '' });

    } catch (err) {
      console.error('Error updating navigation:', err.response?.data?.message || err.message);
      setUpdateNavigationError(err.response?.data?.message || err.message || 'Failed to update navigation. Please try again.');
    } finally {
      setUpdateNavigationLoading(false);
    }
  };


  // Function to render the route on the map using GeoJSON (if available from API)
  const renderRouteOnMap = useMemo(() => {
    if (!directionsResult || !directionsResult.routes || directionsResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Route Summary</h3>
        {directionsResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Distance:</strong> {route.distance}</p>
            <p><strong>Duration:</strong> {route.duration}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Google Maps</a></p>
          </div>
        ))}
      </div>
    );
  }, [directionsResult]);

  // Render navigation result summary (optional, as navigation typically redirects)
  const renderNavigationSummary = useMemo(() => {
    if (!navigationResult || !navigationResult.routes || navigationResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Navigation Started!</h3>
        {navigationResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Destination:</strong> {route.endAddress}</p>
            <p><strong>Estimated Duration:</strong> {route.duration}</p>
            <p><strong>Estimated Distance:</strong> {route.distance}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p className="mt-2 text-green-600 font-medium">Redirecting to Google Maps...</p>
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Click here if not redirected</a></p>
          </div>
        ))}
      </div>
    );
  }, [navigationResult]);

  // Render search along route results
  const renderSearchAlongRouteResults = useMemo(() => {
    if (!searchAlongRouteResults || !searchAlongRouteResults.places || searchAlongRouteResults.places.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-xs">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Places Along Route ({searchAlongRouteResults.query})</h3>
        {searchAlongRouteResults.places.map((place, index) => (
          <div key={place.id || index} className="text-sm text-text-secondary mb-3 border-b pb-2 last:border-b-0 last:pb-0">
            <p className="font-medium text-text-DEFAULT">{place.name}</p>
            <p>{place.address}</p>
            {searchAlongRouteResults.detours && searchAlongRouteResults.detours[index] && (
              <p>Detour: {searchAlongRouteResults.detours[index].detourDuration} ({searchAlongRouteResults.detours[index].detourDistance})</p>
            )}
            {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
            {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
          </div>
        ))}
      </div>
    );
  }, [searchAlongRouteResults]);

  // Render analyze route results
  const renderAnalyzeRouteResults = useMemo(() => {
    if (!analyzeRouteResult) {
      return null;
    }

    return (
      <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-sm">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Route Analysis</h3>
        <div className="text-sm text-text-secondary">
          {analyzeRouteResult.traffic_conditions && (
            <p><strong>Traffic:</strong> {analyzeRouteResult.traffic_conditions}</p>
          )}
          {analyzeRouteResult.road_closures && analyzeRouteResult.road_closures.length > 0 && (
            <div>
              <p className="font-medium mt-2">Road Closures:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.road_closures.map((closure, index) => (
                  <li key={index}>{closure.description} (Impact: {closure.impact})</li>
                ))}
              </ul>
            </div>
          )}
          {analyzeRouteResult.events && analyzeRouteResult.events.length > 0 && (
            <div>
              <p className="font-medium mt-2">Events:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.events.map((event, index) => (
                  <li key={index}>{event.description} (Type: {event.type})</li>
                ))}
              </ul>
            </div>
          )}
          {!analyzeRouteResult.traffic_conditions &&
           (!analyzeRouteResult.road_closures || analyzeRouteResult.road_closures.length === 0) &&
           (!analyzeRouteResult.events || analyzeRouteResult.events.length === 0) && (
            <p>No specific incidents or events reported for this route at the moment.</p>
          )}
        </div>
      </div>
    );
  }, [analyzeRouteResult]);

  // Render report on navigation results (simple confirmation)
  const renderReportOnNavigationResult = useMemo(() => {
    if (!reportOnNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Report Submitted Successfully!</p>
        <p className="text-sm">Confirmation: {reportOnNavigationResult.status || 'Report received.'}</p>
      </div>
    );
  }, [reportOnNavigationResult]);

  // Render update navigation results (simple confirmation)
  const renderUpdateNavigationResult = useMemo(() => {
    if (!updateNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Navigation Updated Successfully!</p>
        <p className="text-sm">Response: {updateNavigationResult.status || JSON.stringify(updateNavigationResult)}</p>
      </div>
    );
  }, [updateNavigationResult]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError || reportOnNavigationError || updateNavigationError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError || reportOnNavigationError || updateNavigationError}</span>
          </div>
        )}

        {/* Search Bar and Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
              setGeocodingError('');
              // Hide other forms
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false); // Hide update form
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
          <button
            onClick={() => {
              setShowDirectionsForm(!showDirectionsForm);
              setDirectionsError('');
              setDirectionsResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false); // Hide update form
            }}
            className="whitespace-nowrap px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300 shadow"
          >
            {showDirectionsForm ? 'Cancel Directions' : 'Get Directions'}
          </button>
          <button
            onClick={() => {
              setShowNavigationForm(!showNavigationForm);
              setNavigationError('');
              setNavigationResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false); // Hide update form
            }}
            className="whitespace-nowrap px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-300 shadow"
          >
            {showNavigationForm ? 'Cancel Navigation' : 'Start Navigation'}
          </button>
          <button
            onClick={() => {
              setShowSearchAlongRouteForm(!showSearchAlongRouteForm);
              setSearchAlongRouteError('');
              setSearchAlongRouteResults(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false); // Hide update form
            }}
            className="whitespace-nowrap px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors duration-300 shadow"
          >
            {showSearchAlongRouteForm ? 'Cancel Search' : 'Search Along Route'}
          </button>
           <button
            onClick={() => {
              setShowAnalyzeRouteForm(!showAnalyzeRouteForm);
              setAnalyzeRouteError('');
              setAnalyzeRouteResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false); // Hide update form
            }}
            className="whitespace-nowrap px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-300 shadow"
          >
            {showAnalyzeRouteForm ? 'Cancel Analysis' : 'Analyze Route'}
          </button>
          <button
            onClick={() => {
              setShowReportOnNavigationForm(!showReportOnNavigationForm);
              setReportOnNavigationError('');
              setReportOnNavigationResult(null);
              setReportOnNavigationData({ eventType: '', description: '', latitude: '', longitude: '' }); // Reset form data
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowUpdateNavigationForm(false); // Hide update form
            }}
            className="whitespace-nowrap px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-300 shadow"
          >
            {showReportOnNavigationForm ? 'Cancel Report' : 'Report Incident'}
          </button>
          <button
            onClick={() => {
              setShowUpdateNavigationForm(!showUpdateNavigationForm);
              setUpdateNavigationError('');
              setUpdateNavigationResult(null);
              setUpdateNavigationData({ trafficConditions: '', roadClosures: '', events: '', latitude: '', longitude: '' }); // Reset form data
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors duration-300 shadow"
          >
            {showUpdateNavigationForm ? 'Cancel Update' : 'Update Navigation'}
          </button>
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   {/* Add status selection for utility points if you want to manually set initial status */}
                  <div className="md:col-span-2">
                    <label htmlFor="utilityStatus" className="block text-sm font-medium text-text-secondary mb-1">Status</label>
                    <select
                      name="status"
                      value={addFormData.status}
                      onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    >
                      <option value="operational">Operational</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="faulty">Faulty</option>
                    </select>
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Directions Form (Conditional) */}
        {showDirectionsForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Get Directions</h3>
            <form onSubmit={handleGetDirections} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="directionsOrigin" className="block text-sm font-medium text-text-secondary mb-1">Origin (e.g., "MY_LOCATION", "Estate Gate", or an address)</label>
                <input type="text" id="directionsOrigin" value={directionsOrigin} onChange={(e) => setDirectionsOrigin(e.target.value)}
                  placeholder="e.g., MY_LOCATION"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="directionsDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Plot 15B", "Water Pump A", or an address)</label>
                <input type="text" id="directionsDestination" required value={directionsDestination} onChange={(e) => setDirectionsDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="travelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="travelMode" value={directionsTravelMode} onChange={(e) => setDirectionsTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    directionsLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600'
                  }`}
                  disabled={directionsLoading}
                >
                  {directionsLoading ? 'Getting Directions...' : 'Get Directions'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Navigation Form (Conditional) */}
        {showNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Start Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              This will attempt to start live navigation in Google Maps.
            </p>
            <form onSubmit={handleStartNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="navigationDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Estate Office", "Faulty Transformer", or an address)</label>
                <input type="text" id="navigationDestination" required value={navigationDestination} onChange={(e) => setNavigationDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="navigationTravelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="navigationTravelMode" value={navigationTravelMode} onChange={(e) => setNavigationTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    navigationLoading ? 'bg-purple-300 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600'
                  }`}
                  disabled={navigationLoading}
                >
                  {navigationLoading ? 'Starting Navigation...' : 'Start Navigation'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search Along Route Form (Conditional) */}
        {showSearchAlongRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Search Along Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Requires an active route. Please get directions or start navigation first.
            </p>
            <form onSubmit={handleSearchAlongRoute} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="searchAlongRouteQuery" className="block text-sm font-medium text-text-secondary mb-1">Search Query (e.g., "water pump", "gas station", "restaurant")</label>
                <input type="text" id="searchAlongRouteQuery" required value={searchAlongRouteQuery} onChange={(e) => setSearchAlongRouteQuery(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    searchAlongRouteLoading || !currentRouteId ? 'bg-orange-300 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600'
                  }`}
                  disabled={searchAlongRouteLoading || !currentRouteId}
                >
                  {searchAlongRouteLoading ? 'Searching...' : 'Search Along Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {/* Analyze Route Form (Conditional - simplified, just a button) */}
        {showAnalyzeRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Analyze Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Get real-time traffic, road closures, and event information for the active route.
            </p>
            <div className="md:col-span-2">
                <button
                  type="button" // Use type="button" to prevent form submission
                  onClick={handleAnalyzeRoute}
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    analyzeRouteLoading || !currentRouteId ? 'bg-green-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600'
                  }`}
                  disabled={analyzeRouteLoading || !currentRouteId}
                >
                  {analyzeRouteLoading ? 'Analyzing...' : 'Analyze Current Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
          </div>
        )}

        {/* Report on Navigation Form (Conditional) */}
        {showReportOnNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Report Incident on Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Report an event or issue along the currently active route.
            </p>
            <form onSubmit={handleReportOnNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="eventType" className="block text-sm font-medium text-text-secondary mb-1">Event Type</label>
                <select id="eventType" name="eventType" required value={reportOnNavigationData.eventType} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="">Select Event Type</option>
                  <option value="traffic_jam">Traffic Jam</option>
                  <option value="road_closure">Road Closure</option>
                  <option value="accident">Accident</option>
                  <option value="construction">Construction</option>
                  <option value="hazard">Hazard</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-text-secondary mb-1">Description</label>
                <textarea id="description" name="description" required value={reportOnNavigationData.description} onChange={handleReportFormChange}
                  rows="3"
                  placeholder="Briefly describe the incident (e.g., 'Heavy traffic near market', 'Pothole on main road')"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                ></textarea>
              </div>
              {/* Optional: Location fields for the report */}
              <p className="md:col-span-2 text-sm text-text-secondary mb-1">
                (Optional) Click on the map to set the precise location of the incident, or manually enter coordinates.
              </p>
              <div>
                <label htmlFor="reportLatitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" id="reportLatitude" name="latitude" value={reportOnNavigationData.latitude} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="reportLongitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" id="reportLongitude" name="longitude" value={reportOnNavigationData.longitude} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    reportOnNavigationLoading || !currentRouteId ? 'bg-red-300 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600'
                  }`}
                  disabled={reportOnNavigationLoading || !currentRouteId}
                >
                  {reportOnNavigationLoading ? 'Reporting...' : 'Submit Report'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {/* Update Navigation Form (Conditional) */}
        {showUpdateNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Update Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              Update the active navigation session with new information. All fields are optional; leave empty to just refresh.
            </p>
            <form onSubmit={handleUpdateNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="trafficConditions" className="block text-sm font-medium text-text-secondary mb-1">Traffic Conditions</label>
                <input type="text" id="trafficConditions" name="trafficConditions" value={updateNavigationData.trafficConditions} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'heavy_traffic', 'clear'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="roadClosures" className="block text-sm font-medium text-text-secondary mb-1">Road Closures (comma-separated)</label>
                <input type="text" id="roadClosures" name="roadClosures" value={updateNavigationData.roadClosures} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'Main Street closed', 'Bridge out on North Rd'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="events" className="block text-sm font-medium text-text-secondary mb-1">Events (comma-separated)</label>
                <input type="text" id="events" name="events" value={updateNavigationData.events} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'Parade on High Street', 'Construction on ring road'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              {/* Optional: Current Location for the update */}
              <p className="md:col-span-2 text-sm text-text-secondary mb-1">
                (Optional) Update current location. Click on the map or manually enter coordinates.
              </p>
              <div>
                <label htmlFor="updateLatitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" id="updateLatitude" name="latitude" value={updateNavigationData.latitude} onChange={handleUpdateFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="updateLongitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" id="updateLongitude" name="longitude" value={updateNavigationData.longitude} onChange={handleUpdateFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    updateNavigationLoading || !currentRouteId ? 'bg-teal-300 cursor-not-allowed' : 'bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-600'
                  }`}
                  disabled={updateNavigationLoading || !currentRouteId}
                >
                  {updateNavigationLoading ? 'Updating...' : 'Update Navigation'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200 relative">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        utility.status === 'faulty' ? L.icon({
                            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1000/1000676.png',
                            iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32],
                            className: 'filter brightness-75 hue-rotate-180 saturate-150'
                        }) :
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className={`capitalize font-bold ${utility.status === 'faulty' ? 'text-red-600' : utility.status === 'under_maintenance' ? 'text-orange-500' : 'text-green-600'}`}>
                            {utility.status?.replace(/_/g, ' ') || 'N/A'}
                          </span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Markers for Search Along Route Results */}
              {searchAlongRouteResults && searchAlongRouteResults.places && searchAlongRouteResults.places.map((place) => (
                <Marker
                  key={place.id}
                  position={[place.latitude, place.longitude]} // Assuming place object has latitude/longitude
                  icon={L.icon({
                    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684809.png', // Example: a generic pin icon for found places
                    iconSize: [32, 32],
                    iconAnchor: [16, 32],
                    popupAnchor: [0, -32]
                  })}
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">{place.name}</div>
                    <div className="text-sm text-text-secondary">
                      <p>{place.address}</p>
                      {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
                      {place.detourDuration && place.detourDistance && (
                        <p>Detour: {place.detourDuration} ({place.detourDistance})</p>
                      )}
                      {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
                    </div>
                  </Popup>
                </Marker>
              ))}


              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
              {showReportOnNavigationForm && <LocationMarker onMapClick={handleMapClick} />}
              {showUpdateNavigationForm && <LocationMarker onMapClick={handleMapClick} />} {/* Allow map clicks to set update location */}
            </MapContainer>
            {renderRouteOnMap}
            {renderNavigationSummary}
            {renderSearchAlongRouteResults}
            {renderAnalyzeRouteResults}
            {renderReportOnNavigationResult}
            {renderUpdateNavigationResult} {/* Display update confirmation */}
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;


// server/routes/mapRoutes.js
const express = require('express');
const router = express.Router();
const {
  findDirections,
  startNavigation,
  searchAlongRoute,
  analyzeRoute,
  reportOnNavigation,
  updateNavigation,
  stopNavigation // Import the new controller function
} = require('../controllers/mapController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Route to get directions
router.post('/directions', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), findDirections);

// Route to start navigation
router.post('/navigate', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), startNavigation);

// Route to search along a route
router.post('/search-along-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), searchAlongRoute);

// Route to analyze an existing route
router.post('/analyze-route', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), analyzeRoute);

// Route to report on ongoing navigation
router.post('/report-on-navigation', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), reportOnNavigation);

// Route to update ongoing navigation
router.post('/update-navigation', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), updateNavigation);

// Route to stop ongoing navigation
router.post('/stop-navigation', protect, authorize(['estate_manager', 'maintenance_staff', 'resident']), stopNavigation); // Add this line

module.exports = router;


// server/controllers/mapController.js
const maps_navigation = require('@googlemaps/maps-navigation');

// ... (existing findDirections, startNavigation, searchAlongRoute, analyzeRoute, reportOnNavigation, updateNavigation exports) ...

// @desc    Stop an ongoing navigation session
// @route   POST /api/map/stop-navigation
// @access  Private (estate_manager, maintenance_staff, resident)
exports.stopNavigation = async (req, res, next) => {
  try {
    // The maps_navigation.stop_navigation() tool typically doesn't require any parameters.
    // It simply signals the end of the current navigation.
    const stopResult = await maps_navigation.stop_navigation();

    if (typeof stopResult === 'string' && stopResult.includes('Error')) {
      // Handle tool errors if any (though less common for stop_navigation)
      return res.status(400).json({ message: stopResult });
    }

    // Reset currentRouteId on the server side if you were tracking it for the session
    // (This example assumes routeId is managed client-side, but good to know for server-side state)
    // You might also clear any session-specific navigation data here.

    res.json({ message: 'Navigation stopped successfully.', details: stopResult });
  } catch (error) {
    console.error('Error stopping navigation:', error);
    next(error);
  }
};




import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15;

// Socket.IO server URL (your backend URL)
const SOCKET_SERVER_URL = process.env.NODE_ENV === 'production'
  ? window.location.origin
  : 'http://localhost:5000';

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedUtilityType, setSelectedUtilityType] = useState('all');

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  // States for Directions/Routing
  const [showDirectionsForm, setShowDirectionsForm] = useState(false);
  const [directionsOrigin, setDirectionsOrigin] = useState('');
  const [directionsDestination, setDirectionsDestination] = useState('');
  const [directionsTravelMode, setDirectionsTravelMode] = useState('driving');
  const [directionsResult, setDirectionsResult] = useState(null); // Stores the route data from API
  const [directionsError, setDirectionsError] = useState('');
  const [directionsLoading, setDirectionsLoading] = useState(false);

  // States for Navigation
  const [showNavigationForm, setShowNavigationForm] = useState(false);
  const [navigationDestination, setNavigationDestination] = useState('');
  const [navigationTravelMode, setNavigationTravelMode] = useState('driving');
  const [navigationResult, setNavigationResult] = useState(null);
  const [navigationError, setNavigationError] = useState('');
  const [navigationLoading, setNavigationLoading] = useState(false);

  // State for Search Along Route
  const [showSearchAlongRouteForm, setShowSearchAlongRouteForm] = useState(false);
  const [searchAlongRouteQuery, setSearchAlongRouteQuery] = useState('');
  const [searchAlongRouteResults, setSearchAlongRouteResults] = useState(null); // Stores places found along route
  const [searchAlongRouteError, setSearchAlongRouteError] = useState('');
  const [searchAlongRouteLoading, setSearchAlongRouteLoading] = useState(false);

  // State for Analyze Route
  const [showAnalyzeRouteForm, setShowAnalyzeRouteForm] = useState(false);
  const [analyzeRouteResult, setAnalyzeRouteResult] = useState(null);
  const [analyzeRouteError, setAnalyzeRouteError] = useState('');
  const [analyzeRouteLoading, setAnalyzeRouteLoading] = useState(false);

  // State for Report on Navigation
  const [showReportOnNavigationForm, setShowReportOnNavigationForm] = useState(false);
  const [reportOnNavigationData, setReportOnNavigationData] = useState({
    eventType: '',
    description: '',
    latitude: '',
    longitude: '',
  });
  const [reportOnNavigationResult, setReportOnNavigationResult] = useState(null); // Success/confirmation message
  const [reportOnNavigationError, setReportOnNavigationError] = useState('');
  const [reportOnNavigationLoading, setReportOnNavigationLoading] = useState(false);

  // State for Update Navigation
  const [showUpdateNavigationForm, setShowUpdateNavigationForm] = useState(false);
  const [updateNavigationData, setUpdateNavigationData] = useState({
    trafficConditions: '',
    roadClosures: '', // Storing as string for simplicity, would be array of objects in full implementation
    events: '', // Storing as string for simplicity, would be array of objects in full implementation
    latitude: '',
    longitude: '',
  });
  const [updateNavigationResult, setUpdateNavigationResult] = useState(null);
  const [updateNavigationError, setUpdateNavigationError] = useState('');
  const [updateNavigationLoading, setUpdateNavigationLoading] = useState(false);

  // State for Stop Navigation
  const [showStopNavigationButton, setShowStopNavigationButton] = useState(false); // Controls visibility of the button
  const [stopNavigationResult, setStopNavigationResult] = useState(null);
  const [stopNavigationError, setStopNavigationError] = useState('');
  const [stopNavigationLoading, setStopNavigationLoading] = useState(false);


  const [currentRouteId, setCurrentRouteId] = useState(null); // Stores the routeId from last directions/navigation


  const mapRef = useRef();

  // Fetch initial map data
  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const propertiesRes = await api.get('/properties/public');
      setProperties(propertiesRes.data);

      const utilityRes = await api.get('/api/utilities/public');
      setUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMapData();

    // Setup WebSocket connection
    const socket = io(SOCKET_SERVER_URL);

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('utilityStatusUpdate', (updatedUtility) => {
      console.log('Received real-time utility update:', updatedUtility);
      setUtilityPoints(prevUtilityPoints =>
        prevUtilityPoints.map(point =>
          point._id === updatedUtility._id ? { ...point, status: updatedUtility.status } : point
        )
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.disconnect();
    };
  }, [fetchMapData]);

  // Derived state for filtered items based on search and layer control
  const filteredMapItems = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();

    const propertiesToShow = showProperties
      ? properties.filter(p => {
          const matchesQuery = !searchQuery ||
            p.address.toLowerCase().includes(lowerCaseQuery) ||
            p.type.toLowerCase().includes(lowerCaseQuery) ||
            p.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedPropertyType === 'all' || p.type === selectedPropertyType;
          return matchesQuery && matchesType;
        })
      : [];

    const utilitiesToShow = showUtilities
      ? utilityPoints.filter(u => {
          const matchesQuery = !searchQuery ||
            u.name.toLowerCase().includes(lowerCaseQuery) ||
            u.type.toLowerCase().includes(lowerCaseQuery) ||
            u.status.toLowerCase().includes(lowerCaseQuery);
          const matchesType = selectedUtilityType === 'all' || u.type === selectedUtilityType;
          return matchesQuery && matchesType;
        })
      : [];

    return { properties: propertiesToShow, utilities: utilitiesToShow };
  }, [searchQuery, properties, utilityPoints, showProperties, showUtilities, selectedPropertyType, selectedUtilityType]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setReportOnNavigationData(prev => ({ // Set location for report if map is clicked
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setUpdateNavigationData(prev => ({ // Set location for update if map is clicked
        ...prev,
        latitude: latlng.lat,
        longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleReportFormChange = (e) => {
    const { name, value } = e.target;
    setReportOnNavigationData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUpdateFormChange = (e) => {
    const { name, value } = e.target;
    setUpdateNavigationData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      setReportOnNavigationData(prev => ({ // Set location for report if address is geocoded
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      setUpdateNavigationData(prev => ({ // Set location for update if address is geocoded
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
      setReportOnNavigationData(prev => ({ ...prev, latitude: '', longitude: '' })); // Clear report location too
      setUpdateNavigationData(prev => ({ ...prev, latitude: '', longitude: '' })); // Clear update location too
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: addFormData.status,
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData();
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type));
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type));
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  // Handle Directions Submission
  const handleGetDirections = async (e) => {
    e.preventDefault();
    setDirectionsLoading(true);
    setDirectionsError('');
    setDirectionsResult(null);
    setNavigationResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error


    if (!directionsDestination) {
      setDirectionsError('Destination is required for directions.');
      setDirectionsLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/directions', {
        origin: directionsOrigin || 'MY_LOCATION',
        destination: directionsDestination,
        travelMode: directionsTravelMode,
      }, config);

      setDirectionsResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
        setShowStopNavigationButton(true); // Show stop button when a route is active
      } else {
        setCurrentRouteId(null);
        setShowStopNavigationButton(false);
      }

    } catch (err) {
      console.error('Error getting directions:', err.response?.data?.message || err.message);
      setDirectionsError(err.response?.data?.message || err.message || 'Failed to get directions. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
      setShowStopNavigationButton(false);
    } finally {
      setDirectionsLoading(false);
    }
  };

  // Handle Navigation Submission
  const handleStartNavigation = async (e) => {
    e.preventDefault();
    setNavigationLoading(true);
    setNavigationError('');
    setNavigationResult(null);
    setDirectionsResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!navigationDestination) {
      setNavigationError('Destination is required to start navigation.');
      setNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/navigate', {
        destination: navigationDestination,
        travelMode: navigationTravelMode,
      }, config);

      setNavigationResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
        setShowStopNavigationButton(true); // Show stop button when a route is active
      } else {
        setCurrentRouteId(null);
        setShowStopNavigationButton(false);
      }

      if (response.data.mapUrl) {
        window.open(response.data.mapUrl, '_blank');
      } else if (response.data.routes && response.data.routes.length > 0 && response.data.routes[0].url) {
         window.open(response.data.routes[0].url, '_blank');
      } else {
          setNavigationError('Navigation started, but no map URL provided. Check Google Maps directly.');
      }

    } catch (err) {
      console.error('Error starting navigation:', err.response?.data?.message || err.message);
      setNavigationError(err.response?.data?.message || err.message || 'Failed to start navigation. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
      setShowStopNavigationButton(false);
    } finally {
      setNavigationLoading(false);
    }
  };

  // Handle Search Along Route Submission
  const handleSearchAlongRoute = async (e) => {
    e.preventDefault();
    setSearchAlongRouteLoading(true);
    setSearchAlongRouteError('');
    setSearchAlongRouteResults(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!searchAlongRouteQuery) {
      setSearchAlongRouteError('Search query is required.');
      setSearchAlongRouteLoading(false);
      return;
    }
    if (!currentRouteId) {
      setSearchAlongRouteError('No active route found. Please get directions or start navigation first.');
      setSearchAlongRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/search-along-route', {
        query: searchAlongRouteQuery,
        routeId: currentRouteId,
      }, config);

      setSearchAlongRouteResults(response.data);

    } catch (err) {
      console.error('Error searching along route:', err.response?.data?.message || err.message);
      setSearchAlongRouteError(err.response?.data?.message || err.message || 'Failed to search along route. Ensure a route is active.');
    } finally {
      setSearchAlongRouteLoading(false);
    }
  };

  // Handle Analyze Route Submission
  const handleAnalyzeRoute = async () => {
    setAnalyzeRouteLoading(true);
    setAnalyzeRouteError('');
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!currentRouteId) {
      setAnalyzeRouteError('No active route found to analyze. Please get directions or start navigation first.');
      setAnalyzeRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/analyze-route', {
        routeId: currentRouteId,
      }, config);

      setAnalyzeRouteResult(response.data);

    } catch (err) {
      console.error('Error analyzing route:', err.response?.data?.message || err.message);
      setAnalyzeRouteError(err.response?.data?.message || err.message || 'Failed to analyze route. Ensure a route is active.');
    } finally {
      setAnalyzeRouteLoading(false);
    }
  };

  // Handle Report on Navigation Submission
  const handleReportOnNavigation = async (e) => {
    e.preventDefault();
    setReportOnNavigationLoading(true);
    setReportOnNavigationError('');
    setReportOnNavigationResult(null);
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!currentRouteId) {
      setReportOnNavigationError('No active route found to report on. Please get directions or start navigation first.');
      setReportOnNavigationLoading(false);
      return;
    }
    if (!reportOnNavigationData.eventType || !reportOnNavigationData.description) {
      setReportOnNavigationError('Event Type and Description are required.');
      setReportOnNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const payload = {
        routeId: currentRouteId,
        event_type: reportOnNavigationData.eventType,
        description: reportOnNavigationData.description,
      };

      // Only add location if both latitude and longitude are provided
      if (reportOnNavigationData.latitude && reportOnNavigationData.longitude) {
        payload.latitude = parseFloat(reportOnNavigationData.latitude);
        payload.longitude = parseFloat(reportOnNavigationData.longitude);
      }

      const response = await api.post('/api/map/report-on-navigation', payload, config);

      setReportOnNavigationResult(response.data);
      // Optionally clear form after successful report
      setReportOnNavigationData({ eventType: '', description: '', latitude: '', longitude: '' });

    } catch (err) {
      console.error('Error reporting on navigation:', err.response?.data?.message || err.message);
      setReportOnNavigationError(err.response?.data?.message || err.message || 'Failed to report incident. Please try again.');
    } finally {
      setReportOnNavigationLoading(false);
    }
  };

  // Handle Update Navigation Submission
  const handleUpdateNavigation = async (e) => {
    e.preventDefault();
    setUpdateNavigationLoading(true);
    setUpdateNavigationError('');
    setUpdateNavigationResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!currentRouteId) {
      setUpdateNavigationError('No active route found to update. Please get directions or start navigation first.');
      setUpdateNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const payload = {
        routeId: currentRouteId,
      };

      if (updateNavigationData.trafficConditions) {
        payload.traffic_conditions = updateNavigationData.trafficConditions;
      }
      // For road_closures and events, assuming comma-separated string for simplicity
      // In a real app, you'd likely use a more structured input (e.g., array of objects)
      if (updateNavigationData.roadClosures) {
        payload.road_closures = updateNavigationData.roadClosures.split(',').map(item => item.trim());
      }
      if (updateNavigationData.events) {
        payload.events = updateNavigationData.events.split(',').map(item => item.trim());
      }
      // Only add location if both latitude and longitude are provided
      if (updateNavigationData.latitude && updateNavigationData.longitude) {
        payload.current_location = {
          latitude: parseFloat(updateNavigationData.latitude),
          longitude: parseFloat(updateNavigationData.longitude),
        };
      }

      const response = await api.post('/api/map/update-navigation', payload, config);

      setUpdateNavigationResult(response.data);
      // Optionally clear form after successful update, or keep data to show what was sent
      // setUpdateNavigationData({ trafficConditions: '', roadClosures: '', events: '', latitude: '', longitude: '' });

    } catch (err) {
      console.error('Error updating navigation:', err.response?.data?.message || err.message);
      setUpdateNavigationError(err.response?.data?.message || err.message || 'Failed to update navigation. Please try again.');
    } finally {
      setUpdateNavigationLoading(false);
    }
  };

  // Handle Stop Navigation
  const handleStopNavigation = async () => {
    setStopNavigationLoading(true);
    setStopNavigationError('');
    setStopNavigationResult(null);
    setDirectionsResult(null); // Clear directions/navigation results on stop
    setNavigationResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setUpdateNavigationResult(null);

    if (!currentRouteId) {
      setStopNavigationError('No active navigation to stop.');
      setStopNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/stop-navigation', {}, config); // No body needed for stop_navigation

      setStopNavigationResult(response.data);
      setCurrentRouteId(null); // Clear the route ID as navigation has stopped
      setShowStopNavigationButton(false); // Hide the stop button
    } catch (err) {
      console.error('Error stopping navigation:', err.response?.data?.message || err.message);
      setStopNavigationError(err.response?.data?.message || err.message || 'Failed to stop navigation. Please try again.');
    } finally {
      setStopNavigationLoading(false);
    }
  };


  // Function to render the route on the map using GeoJSON (if available from API)
  const renderRouteOnMap = useMemo(() => {
    if (!directionsResult || !directionsResult.routes || directionsResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Route Summary</h3>
        {directionsResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Distance:</strong> {route.distance}</p>
            <p><strong>Duration:</strong> {route.duration}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Google Maps</a></p>
          </div>
        ))}
      </div>
    );
  }, [directionsResult]);

  // Render navigation result summary (optional, as navigation typically redirects)
  const renderNavigationSummary = useMemo(() => {
    if (!navigationResult || !navigationResult.routes || navigationResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Navigation Started!</h3>
        {navigationResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Destination:</strong> {route.endAddress}</p>
            <p><strong>Estimated Duration:</strong> {route.duration}</p>
            <p><strong>Estimated Distance:</strong> {route.distance}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p className="mt-2 text-green-600 font-medium">Redirecting to Google Maps...</p>
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Click here if not redirected</a></p>
          </div>
        ))}
      </div>
    );
  }, [navigationResult]);

  // Render search along route results
  const renderSearchAlongRouteResults = useMemo(() => {
    if (!searchAlongRouteResults || !searchAlongRouteResults.places || searchAlongRouteResults.places.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-xs">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Places Along Route ({searchAlongRouteResults.query})</h3>
        {searchAlongRouteResults.places.map((place, index) => (
          <div key={place.id || index} className="text-sm text-text-secondary mb-3 border-b pb-2 last:border-b-0 last:pb-0">
            <p className="font-medium text-text-DEFAULT">{place.name}</p>
            <p>{place.address}</p>
            {searchAlongRouteResults.detours && searchAlongRouteResults.detours[index] && (
              <p>Detour: {searchAlongRouteResults.detours[index].detourDuration} ({searchAlongRouteResults.detours[index].detourDistance})</p>
            )}
            {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
            {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
          </div>
        ))}
      </div>
    );
  }, [searchAlongRouteResults]);

  // Render analyze route results
  const renderAnalyzeRouteResults = useMemo(() => {
    if (!analyzeRouteResult) {
      return null;
    }

    return (
      <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-sm">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Route Analysis</h3>
        <div className="text-sm text-text-secondary">
          {analyzeRouteResult.traffic_conditions && (
            <p><strong>Traffic:</strong> {analyzeRouteResult.traffic_conditions}</p>
          )}
          {analyzeRouteResult.road_closures && analyzeRouteResult.road_closures.length > 0 && (
            <div>
              <p className="font-medium mt-2">Road Closures:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.road_closures.map((closure, index) => (
                  <li key={index}>{closure.description} (Impact: {closure.impact})</li>
                ))}
              </ul>
            </div>
          )}
          {analyzeRouteResult.events && analyzeRouteResult.events.length > 0 && (
            <div>
              <p className="font-medium mt-2">Events:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.events.map((event, index) => (
                  <li key={index}>{event.description} (Type: {event.type})</li>
                ))}
              </ul>
            </div>
          )}
          {!analyzeRouteResult.traffic_conditions &&
           (!analyzeRouteResult.road_closures || analyzeRouteResult.road_closures.length === 0) &&
           (!analyzeRouteResult.events || analyzeRouteResult.events.length === 0) && (
            <p>No specific incidents or events reported for this route at the moment.</p>
          )}
        </div>
      </div>
    );
  }, [analyzeRouteResult]);

  // Render report on navigation results (simple confirmation)
  const renderReportOnNavigationResult = useMemo(() => {
    if (!reportOnNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Report Submitted Successfully!</p>
        <p className="text-sm">Confirmation: {reportOnNavigationResult.status || 'Report received.'}</p>
      </div>
    );
  }, [reportOnNavigationResult]);

  // Render update navigation results (simple confirmation)
  const renderUpdateNavigationResult = useMemo(() => {
    if (!updateNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Navigation Updated Successfully!</p>
        <p className="text-sm">Response: {updateNavigationResult.status || JSON.stringify(updateNavigationResult)}</p>
      </div>
    );
  }, [updateNavigationResult]);

  // Render stop navigation results (simple confirmation)
  const renderStopNavigationResult = useMemo(() => {
    if (!stopNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-gray-100 border border-gray-400 text-gray-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Navigation Stopped!</p>
        <p className="text-sm">{stopNavigationResult.message || 'Navigation session has ended.'}</p>
      </div>
    );
  }, [stopNavigationResult]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError || reportOnNavigationError || updateNavigationError || stopNavigationError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError || reportOnNavigationError || updateNavigationError || stopNavigationError}</span>
          </div>
        )}

        {/* Search Bar and Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search properties or utilities (address, type, status)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
              setGeocodingError('');
              // Hide other forms
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
          <button
            onClick={() => {
              setShowDirectionsForm(!showDirectionsForm);
              setDirectionsError('');
              setDirectionsResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300 shadow"
          >
            {showDirectionsForm ? 'Cancel Directions' : 'Get Directions'}
          </button>
          <button
            onClick={() => {
              setShowNavigationForm(!showNavigationForm);
              setNavigationError('');
              setNavigationResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-300 shadow"
          >
            {showNavigationForm ? 'Cancel Navigation' : 'Start Navigation'}
          </button>
          <button
            onClick={() => {
              setShowSearchAlongRouteForm(!showSearchAlongRouteForm);
              setSearchAlongRouteError('');
              setSearchAlongRouteResults(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors duration-300 shadow"
          >
            {showSearchAlongRouteForm ? 'Cancel Search' : 'Search Along Route'}
          </button>
           <button
            onClick={() => {
              setShowAnalyzeRouteForm(!showAnalyzeRouteForm);
              setAnalyzeRouteError('');
              setAnalyzeRouteResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-300 shadow"
          >
            {showAnalyzeRouteForm ? 'Cancel Analysis' : 'Analyze Route'}
          </button>
          <button
            onClick={() => {
              setShowReportOnNavigationForm(!showReportOnNavigationForm);
              setReportOnNavigationError('');
              setReportOnNavigationResult(null);
              setReportOnNavigationData({ eventType: '', description: '', latitude: '', longitude: '' }); // Reset form data
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-300 shadow"
          >
            {showReportOnNavigationForm ? 'Cancel Report' : 'Report Incident'}
          </button>
          <button
            onClick={() => {
              setShowUpdateNavigationForm(!showUpdateNavigationForm);
              setUpdateNavigationError('');
              setUpdateNavigationResult(null);
              setUpdateNavigationData({ trafficConditions: '', roadClosures: '', events: '', latitude: '', longitude: '' }); // Reset form data
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors duration-300 shadow"
          >
            {showUpdateNavigationForm ? 'Cancel Update' : 'Update Navigation'}
          </button>
          {showStopNavigationButton && ( // Only show if a route is active
            <button
              onClick={handleStopNavigation}
              className={`whitespace-nowrap px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors duration-300 shadow ${
                stopNavigationLoading ? 'cursor-not-allowed opacity-70' : ''
              }`}
              disabled={stopNavigationLoading || !currentRouteId}
            >
              {stopNavigationLoading ? 'Stopping...' : 'Stop Navigation'}
            </button>
          )}
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   {/* Add status selection for utility points if you want to manually set initial status */}
                  <div className="md:col-span-2">
                    <label htmlFor="utilityStatus" className="block text-sm font-medium text-text-secondary mb-1">Status</label>
                    <select
                      name="status"
                      value={addFormData.status}
                      onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    >
                      <option value="operational">Operational</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="faulty">Faulty</option>
                    </select>
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Directions Form (Conditional) */}
        {showDirectionsForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Get Directions</h3>
            <form onSubmit={handleGetDirections} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="directionsOrigin" className="block text-sm font-medium text-text-secondary mb-1">Origin (e.g., "MY_LOCATION", "Estate Gate", or an address)</label>
                <input type="text" id="directionsOrigin" value={directionsOrigin} onChange={(e) => setDirectionsOrigin(e.target.value)}
                  placeholder="e.g., MY_LOCATION"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="directionsDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Plot 15B", "Water Pump A", or an address)</label>
                <input type="text" id="directionsDestination" required value={directionsDestination} onChange={(e) => setDirectionsDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="travelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="travelMode" value={directionsTravelMode} onChange={(e) => setDirectionsTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    directionsLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600'
                  }`}
                  disabled={directionsLoading}
                >
                  {directionsLoading ? 'Getting Directions...' : 'Get Directions'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Navigation Form (Conditional) */}
        {showNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Start Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              This will attempt to start live navigation in Google Maps.
            </p>
            <form onSubmit={handleStartNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="navigationDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Estate Office", "Faulty Transformer", or an address)</label>
                <input type="text" id="navigationDestination" required value={navigationDestination} onChange={(e) => setNavigationDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="navigationTravelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="navigationTravelMode" value={navigationTravelMode} onChange={(e) => setNavigationTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    navigationLoading ? 'bg-purple-300 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600'
                  }`}
                  disabled={navigationLoading}
                >
                  {navigationLoading ? 'Starting Navigation...' : 'Start Navigation'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search Along Route Form (Conditional) */}
        {showSearchAlongRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Search Along Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Requires an active route. Please get directions or start navigation first.
            </p>
            <form onSubmit={handleSearchAlongRoute} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="searchAlongRouteQuery" className="block text-sm font-medium text-text-secondary mb-1">Search Query (e.g., "water pump", "gas station", "restaurant")</label>
                <input type="text" id="searchAlongRouteQuery" required value={searchAlongRouteQuery} onChange={(e) => setSearchAlongRouteQuery(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    searchAlongRouteLoading || !currentRouteId ? 'bg-orange-300 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600'
                  }`}
                  disabled={searchAlongRouteLoading || !currentRouteId}
                >
                  {searchAlongRouteLoading ? 'Searching...' : 'Search Along Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {/* Analyze Route Form (Conditional - simplified, just a button) */}
        {showAnalyzeRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Analyze Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Get real-time traffic, road closures, and event information for the active route.
            </p>
            <div className="md:col-span-2">
                <button
                  type="button" // Use type="button" to prevent form submission
                  onClick={handleAnalyzeRoute}
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    analyzeRouteLoading || !currentRouteId ? 'bg-green-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600'
                  }`}
                  disabled={analyzeRouteLoading || !currentRouteId}
                >
                  {analyzeRouteLoading ? 'Analyzing...' : 'Analyze Current Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
          </div>
        )}

        {/* Report on Navigation Form (Conditional) */}
        {showReportOnNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Report Incident on Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Report an event or issue along the currently active route.
            </p>
            <form onSubmit={handleReportOnNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="eventType" className="block text-sm font-medium text-text-secondary mb-1">Event Type</label>
                <select id="eventType" name="eventType" required value={reportOnNavigationData.eventType} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="">Select Event Type</option>
                  <option value="traffic_jam">Traffic Jam</option>
                  <option value="road_closure">Road Closure</option>
                  <option value="accident">Accident</option>
                  <option value="construction">Construction</option>
                  <option value="hazard">Hazard</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-text-secondary mb-1">Description</label>
                <textarea id="description" name="description" required value={reportOnNavigationData.description} onChange={handleReportFormChange}
                  rows="3"
                  placeholder="Briefly describe the incident (e.g., 'Heavy traffic near market', 'Pothole on main road')"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                ></textarea>
              </div>
              {/* Optional: Location fields for the report */}
              <p className="md:col-span-2 text-sm text-text-secondary mb-1">
                (Optional) Click on the map to set the precise location of the incident, or manually enter coordinates.
              </p>
              <div>
                <label htmlFor="reportLatitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" id="reportLatitude" name="latitude" value={reportOnNavigationData.latitude} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="reportLongitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" id="reportLongitude" name="longitude" value={reportOnNavigationData.longitude} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    reportOnNavigationLoading || !currentRouteId ? 'bg-red-300 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600'
                  }`}
                  disabled={reportOnNavigationLoading || !currentRouteId}
                >
                  {reportOnNavigationLoading ? 'Reporting...' : 'Submit Report'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {/* Update Navigation Form (Conditional) */}
        {showUpdateNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Update Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              Update the active navigation session with new information. All fields are optional; leave empty to just refresh.
            </p>
            <form onSubmit={handleUpdateNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="trafficConditions" className="block text-sm font-medium text-text-secondary mb-1">Traffic Conditions</label>
                <input type="text" id="trafficConditions" name="trafficConditions" value={updateNavigationData.trafficConditions} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'heavy_traffic', 'clear'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="roadClosures" className="block text-sm font-medium text-text-secondary mb-1">Road Closures (comma-separated)</label>
                <input type="text" id="roadClosures" name="roadClosures" value={updateNavigationData.roadClosures} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'Main Street closed', 'Bridge out on North Rd'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="events" className="block text-sm font-medium text-text-secondary mb-1">Events (comma-separated)</label>
                <input type="text" id="events" name="events" value={updateNavigationData.events} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'Parade on High Street', 'Construction on ring road'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              {/* Optional: Current Location for the update */}
              <p className="md:col-span-2 text-sm text-text-secondary mb-1">
                (Optional) Update current location. Click on the map or manually enter coordinates.
              </p>
              <div>
                <label htmlFor="updateLatitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" id="updateLatitude" name="latitude" value={updateNavigationData.latitude} onChange={handleUpdateFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="updateLongitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" id="updateLongitude" name="longitude" value={updateNavigationData.longitude} onChange={handleUpdateFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    updateNavigationLoading || !currentRouteId ? 'bg-teal-300 cursor-not-allowed' : 'bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-600'
                  }`}
                  disabled={updateNavigationLoading || !currentRouteId}
                >
                  {updateNavigationLoading ? 'Updating...' : 'Update Navigation'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200 relative">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        utility.status === 'faulty' ? L.icon({
                            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1000/1000676.png',
                            iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32],
                            className: 'filter brightness-75 hue-rotate-180 saturate-150'
                        }) :
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className={`capitalize font-bold ${utility.status === 'faulty' ? 'text-red-600' : utility.status === 'under_maintenance' ? 'text-orange-500' : 'text-green-600'}`}>
                            {utility.status?.replace(/_/g, ' ') || 'N/A'}
                          </span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Markers for Search Along Route Results */}
              {searchAlongRouteResults && searchAlongRouteResults.places && searchAlongRouteResults.places.map((place) => (
                <Marker
                  key={place.id}
                  position={[place.latitude, place.longitude]} // Assuming place object has latitude/longitude
                  icon={L.icon({
                    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684809.png', // Example: a generic pin icon for found places
                    iconSize: [32, 32],
                    iconAnchor: [16, 32],
                    popupAnchor: [0, -32]
                  })}
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">{place.name}</div>
                    <div className="text-sm text-text-secondary">
                      <p>{place.address}</p>
                      {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
                      {place.detourDuration && place.detourDistance && (
                        <p>Detour: {place.detourDuration} ({place.detourDistance})</p>
                      )}
                      {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
                    </div>
                  </Popup>
                </Marker>
              ))}


              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
              {showReportOnNavigationForm && <LocationMarker onMapClick={handleMapClick} />}
              {showUpdateNavigationForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
            {renderRouteOnMap}
            {renderNavigationSummary}
            {renderSearchAlongRouteResults}
            {renderAnalyzeRouteResults}
            {renderReportOnNavigationResult}
            {renderUpdateNavigationResult}
            {renderStopNavigationResult} {/* Display stop confirmation */}
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;



// server/controllers/propertyController.js
const Property = require('../models/Property');
const geocoding = require('@googlemaps/google-maps-services-js/dist/geocode/geocode'); // Assuming this is set up or you have a geocoding service

// Helper to sanitize and normalize search inputs
const normalizeSearchQuery = (query) => {
  if (!query) return '';
  return query.toLowerCase().trim();
};

// @desc    Get all properties (public access)
// @route   GET /api/properties/public
// @access  Public
exports.getPublicProperties = async (req, res, next) => {
  try {
    const {
      search,
      type,
      status, // New: Property status filter
      minRentalPrice, // New: Min rental price
      maxRentalPrice, // New: Max rental price
      minBedrooms,    // New: Min bedrooms
      maxBedrooms,    // New: Max bedrooms
      sortBy,         // New: Field to sort by
      sortOrder       // New: Sort order (asc/desc)
    } = req.query;

    let query = {};

    // Existing search logic for address or type
    if (search) {
      const normalizedSearch = normalizeSearchQuery(search);
      query.$or = [
        { address: { $regex: normalizedSearch, $options: 'i' } },
        { type: { $regex: normalizedSearch, $options: 'i' } },
      ];
    }

    // Existing type filter
    if (type && type !== 'all') {
      query.type = type;
    }

    // New: Property status filter
    if (status && status !== 'all') {
      query.status = status;
    }

    // New: Rental Price Range
    if (minRentalPrice || maxRentalPrice) {
      query.rentalPrice = {};
      if (minRentalPrice) {
        query.rentalPrice.$gte = parseFloat(minRentalPrice);
      }
      if (maxRentalPrice) {
        query.rentalPrice.$lte = parseFloat(maxRentalPrice);
      }
    }

    // New: Bedrooms Range
    if (minBedrooms || maxBedrooms) {
      query.bedrooms = {};
      if (minBedrooms) {
        query.bedrooms.$gte = parseInt(minBedrooms);
      }
      if (maxBedrooms) {
        query.bedrooms.$lte = parseInt(maxBedrooms);
      }
    }

    let sort = {};
    if (sortBy) {
      sort[sortBy] = sortOrder === 'desc' ? -1 : 1;
    } else {
      // Default sort (e.g., by creation date or a common field)
      sort.createdAt = -1; // Newest first by default
    }

    const properties = await Property.find(query).sort(sort);

    res.status(200).json(properties);
  } catch (error) {
    next(error);
  }
};


// @desc    Get all properties for admin/estate manager
// @route   GET /api/properties
// @access  Private (estate_manager)
exports.getProperties = async (req, res, next) => {
  try {
    const properties = await Property.find();
    res.status(200).json(properties);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
exports.getProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.status(200).json(property);
  } catch (error) {
    next(error);
  }
};

// @desc    Add new property
// @route   POST /api/properties
// @access  Private (estate_manager)
exports.addProperty = async (req, res, next) => {
  try {
    const { address, type, bedrooms, bathrooms, squareFootage, rentalPrice, purchasePrice, status } = req.body;

    // Optional: Geocode the address if latitude and longitude are not provided
    let latitude = req.body.latitude;
    let longitude = req.body.longitude;

    if (!latitude || !longitude) {
      if (address) {
        // Assuming you have a geocoding service/utility set up.
        // If not, this part needs to be implemented.
        try {
          // Replace with your actual geocoding call
          // For example, if you use @googlemaps/google-maps-services-js:
          // const geoRes = await geocoding.geocode({ address: address, key: process.env.Maps_API_KEY });
          // if (geoRes.data.results.length > 0) {
          //   latitude = geoRes.data.results[0].geometry.location.lat;
          //   longitude = geoRes.data.results[0].geometry.location.lng;
          // } else {
          //   return res.status(400).json({ message: 'Could not geocode address.' });
          // }
          // For now, let's simulate if no external geocoding is set up
          console.warn("No latitude/longitude provided and no geocoding service set up. Property might be saved without coordinates.");
          latitude = 0; // Placeholder
          longitude = 0; // Placeholder
        } catch (geoError) {
          console.error("Geocoding failed:", geoError);
          return res.status(400).json({ message: 'Failed to geocode address provided.' });
        }
      } else {
        return res.status(400).json({ message: 'Address or Latitude/Longitude is required.' });
      }
    }


    const newProperty = new Property({
      address,
      type,
      bedrooms: bedrooms ? parseInt(bedrooms) : undefined,
      bathrooms: bathrooms ? parseInt(bathrooms) : undefined,
      squareFootage: squareFootage ? parseInt(squareFootage) : undefined,
      rentalPrice: rentalPrice ? parseFloat(rentalPrice) : undefined,
      purchasePrice: purchasePrice ? parseFloat(purchasePrice) : undefined,
      latitude,
      longitude,
      status: status || 'vacant', // Default status
    });

    const property = await newProperty.save();
    res.status(201).json(property);
  } catch (error) {
    next(error);
  }
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private (estate_manager)
exports.updateProperty = async (req, res, next) => {
  try {
    const { address, type, bedrooms, bathrooms, squareFootage, rentalPrice, purchasePrice, latitude, longitude, status } = req.body;

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      { address, type, bedrooms, bathrooms, squareFootage, rentalPrice, purchasePrice, latitude, longitude, status },
      { new: true, runValidators: true }
    );

    if (!updatedProperty) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.status(200).json(updatedProperty);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private (estate_manager)
exports.deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findByIdAndDelete(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.status(200).json({ message: 'Property removed' });
  } catch (error) {
    next(error);
  }
};




// server/controllers/utilityController.js
const Utility = require('../models/Utility');

// Helper to sanitize and normalize search inputs
const normalizeSearchQuery = (query) => {
  if (!query) return '';
  return query.toLowerCase().trim();
};

// @desc    Get all utility points (public access)
// @route   GET /api/utilities/public
// @access  Public
exports.getPublicUtilities = async (req, res, next) => {
  try {
    const {
      search,
      type,
      status, // New: Utility status filter
      sortBy, // New: Field to sort by
      sortOrder // New: Sort order (asc/desc)
    } = req.query;

    let query = {};

    // Existing search logic for name or type
    if (search) {
      const normalizedSearch = normalizeSearchQuery(search);
      query.$or = [
        { name: { $regex: normalizedSearch, $options: 'i' } },
        { type: { $regex: normalizedSearch, $options: 'i' } },
      ];
    }

    // Existing type filter
    if (type && type !== 'all') {
      query.type = type;
    }

    // New: Utility status filter
    if (status && status !== 'all') {
      query.status = status;
    }

    let sort = {};
    if (sortBy) {
      sort[sortBy] = sortOrder === 'desc' ? -1 : 1;
    } else {
      // Default sort (e.g., by creation date or a common field)
      sort.createdAt = -1; // Newest first by default
    }

    const utilities = await Utility.find(query).sort(sort);

    res.status(200).json(utilities);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all utility points (admin/estate manager)
// @route   GET /api/utilities
// @access  Private (estate_manager)
exports.getUtilities = async (req, res, next) => {
  try {
    const utilities = await Utility.find();
    res.status(200).json(utilities);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single utility point
// @route   GET /api/utilities/:id
// @access  Public
exports.getUtility = async (req, res, next) => {
  try {
    const utility = await Utility.findById(req.params.id);
    if (!utility) {
      return res.status(404).json({ message: 'Utility point not found' });
    }
    res.status(200).json(utility);
  } catch (error) {
    next(error);
  }
};

// @desc    Add new utility point
// @route   POST /api/utilities
// @access  Private (estate_manager)
exports.addUtility = async (req, res, next) => {
  try {
    const { name, type, latitude, longitude, status, description, lastMaintenance } = req.body;

    const newUtility = new Utility({
      name,
      type,
      latitude,
      longitude,
      status: status || 'operational',
      description,
      lastMaintenance,
    });

    const utility = await newUtility.save();
    res.status(201).json(utility);
  } catch (error) {
    next(error);
  }
};

// @desc    Update utility point
// @route   PUT /api/utilities/:id
// @access  Private (estate_manager)
exports.updateUtility = async (req, res, next) => {
  try {
    const { name, type, latitude, longitude, status, description, lastMaintenance } = req.body;

    const updatedUtility = await Utility.findByIdAndUpdate(
      req.params.id,
      { name, type, latitude, longitude, status, description, lastMaintenance },
      { new: true, runValidators: true }
    );

    if (!updatedUtility) {
      return res.status(404).json({ message: 'Utility point not found' });
    }
    res.status(200).json(updatedUtility);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete utility point
// @route   DELETE /api/utilities/:id
// @access  Private (estate_manager)
exports.deleteUtility = async (req, res, next) => {
  try {
    const utility = await Utility.findByIdAndDelete(req.params.id);
    if (!utility) {
      return res.status(404).json({ message: 'Utility point not found' });
    }
    res.status(200).json({ message: 'Utility point removed' });
  } catch (error) {
    next(error);
  }
};




import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../../services/api';
import { geocode, reverseGeocode } from '../../services/geocoding';
import { houseMarkerIcon, waterUtilityIcon, electricityUtilityIcon } from '../../utils/mapIcons';
import { Link } from 'react-router-dom';
import MarkerClusterGroup from 'react-leaflet-markercluster';
import { io } from 'socket.io-client';
import { useAuth } from '../../context/AuthContext';

// Default center for Nigeria (around Abuja or general center)
const NIGERIA_CENTER = [9.0820, 8.6753];
const DEFAULT_ZOOM = 6;
const ESTATE_ZOOM = 15;

// Socket.IO server URL (your backend URL)
const SOCKET_SERVER_URL = process.env.NODE_ENV === 'production'
  ? window.location.origin
  : 'http://localhost:5000';

// Custom hook to handle map clicks for adding new markers
function LocationMarker({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng);
    },
  });
  return null;
}

function MapPage() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [utilityPoints, setUtilityPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // States for filtering/layer control (existing)
  const [showProperties, setShowProperties] = useState(true);
  const [showUtilities, setShowUtilities] = useState(true);
  const [selectedPropertyType, setSelectedPropertyType] = useState('all');
  const [selectedUtilityType, setSelectedUtilityType] = useState('all');

  // NEW: Advanced Property Filters
  const [propertyStatusFilter, setPropertyStatusFilter] = useState('all'); // vacant, occupied, under_renovation
  const [minRentalPrice, setMinRentalPrice] = useState('');
  const [maxRentalPrice, setMaxRentalPrice] = useState('');
  const [minBedrooms, setMinBedrooms] = useState('');
  const [maxBedrooms, setMaxBedrooms] = useState('');

  // NEW: Advanced Utility Filter
  const [utilityStatusFilter, setUtilityStatusFilter] = useState('all'); // operational, under_maintenance, faulty

  // NEW: Sorting
  const [sortBy, setSortBy] = useState('createdAt'); // Default sort
  const [sortOrder, setSortOrder] = useState('desc'); // Default order

  // State for adding new items with geocoding
  const [newMarkerPos, setNewMarkerPos] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addFormType, setAddFormType] = useState('property');
  const [addFormData, setAddFormData] = useState({
    name: '', type: '', latitude: '', longitude: '', address: '',
    bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational',
  });
  const [geocodingLoading, setGeocodingLoading] = useState(false);
  const [geocodingError, setGeocodingError] = useState('');

  // States for Directions/Routing
  const [showDirectionsForm, setShowDirectionsForm] = useState(false);
  const [directionsOrigin, setDirectionsOrigin] = useState('');
  const [directionsDestination, setDirectionsDestination] = useState('');
  const [directionsTravelMode, setDirectionsTravelMode] = useState('driving');
  const [directionsResult, setDirectionsResult] = useState(null); // Stores the route data from API
  const [directionsError, setDirectionsError] = useState('');
  const [directionsLoading, setDirectionsLoading] = useState(false);

  // States for Navigation
  const [showNavigationForm, setShowNavigationForm] = useState(false);
  const [navigationDestination, setNavigationDestination] = useState('');
  const [navigationTravelMode, setNavigationTravelMode] = useState('driving');
  const [navigationResult, setNavigationResult] = useState(null);
  const [navigationError, setNavigationError] = useState('');
  const [navigationLoading, setNavigationLoading] = useState(false);

  // State for Search Along Route
  const [showSearchAlongRouteForm, setShowSearchAlongRouteForm] = useState(false);
  const [searchAlongRouteQuery, setSearchAlongRouteQuery] = useState('');
  const [searchAlongRouteResults, setSearchAlongRouteResults] = useState(null); // Stores places found along route
  const [searchAlongRouteError, setSearchAlongRouteError] = useState('');
  const [searchAlongRouteLoading, setSearchAlongRouteLoading] = useState(false);

  // State for Analyze Route
  const [showAnalyzeRouteForm, setShowAnalyzeRouteForm] = useState(false);
  const [analyzeRouteResult, setAnalyzeRouteResult] = useState(null);
  const [analyzeRouteError, setAnalyzeRouteError] = useState('');
  const [analyzeRouteLoading, setAnalyzeRouteLoading] = useState(false);

  // State for Report on Navigation
  const [showReportOnNavigationForm, setShowReportOnNavigationForm] = useState(false);
  const [reportOnNavigationData, setReportOnNavigationData] = useState({
    eventType: '',
    description: '',
    latitude: '',
    longitude: '',
  });
  const [reportOnNavigationResult, setReportOnNavigationResult] = useState(null); // Success/confirmation message
  const [reportOnNavigationError, setReportOnNavigationError] = useState('');
  const [reportOnNavigationLoading, setReportOnNavigationLoading] = useState(false);

  // State for Update Navigation
  const [showUpdateNavigationForm, setShowUpdateNavigationForm] = useState(false);
  const [updateNavigationData, setUpdateNavigationData] = useState({
    trafficConditions: '',
    roadClosures: '', // Storing as string for simplicity, would be array of objects in full implementation
    events: '', // Storing as string for simplicity, would be array of objects in full implementation
    latitude: '',
    longitude: '',
  });
  const [updateNavigationResult, setUpdateNavigationResult] = useState(null);
  const [updateNavigationError, setUpdateNavigationError] = useState('');
  const [updateNavigationLoading, setUpdateNavigationLoading] = useState(false);

  // State for Stop Navigation
  const [showStopNavigationButton, setShowStopNavigationButton] = useState(false); // Controls visibility of the button
  const [stopNavigationResult, setStopNavigationResult] = useState(null);
  const [stopNavigationError, setStopNavigationError] = useState('');
  const [stopNavigationLoading, setStopNavigationLoading] = useState(false);


  const [currentRouteId, setCurrentRouteId] = useState(null); // Stores the routeId from last directions/navigation


  const mapRef = useRef();

  // Fetch initial map data and apply filters/sorting
  const fetchMapData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      // Build query parameters for properties
      const propertyQueryParams = new URLSearchParams();
      if (searchQuery) propertyQueryParams.append('search', searchQuery);
      if (selectedPropertyType !== 'all') propertyQueryParams.append('type', selectedPropertyType);
      if (propertyStatusFilter !== 'all') propertyQueryParams.append('status', propertyStatusFilter);
      if (minRentalPrice) propertyQueryParams.append('minRentalPrice', minRentalPrice);
      if (maxRentalPrice) propertyQueryParams.append('maxRentalPrice', maxRentalPrice);
      if (minBedrooms) propertyQueryParams.append('minBedrooms', minBedrooms);
      if (maxBedrooms) propertyQueryParams.append('maxBedrooms', maxBedrooms);
      if (sortBy) propertyQueryParams.append('sortBy', sortBy);
      if (sortOrder) propertyQueryParams.append('sortOrder', sortOrder);


      const propertiesRes = await api.get(`/properties/public?${propertyQueryParams.toString()}`);
      setProperties(propertiesRes.data);

      // Build query parameters for utilities
      const utilityQueryParams = new URLSearchParams();
      if (searchQuery) utilityQueryParams.append('search', searchQuery);
      if (selectedUtilityType !== 'all') utilityQueryParams.append('type', selectedUtilityType);
      if (utilityStatusFilter !== 'all') utilityQueryParams.append('status', utilityStatusFilter);
      if (sortBy) utilityQueryParams.append('sortBy', sortBy);
      if (sortOrder) utilityQueryParams.append('sortOrder', sortOrder);

      const utilityRes = await api.get(`/api/utilities/public?${utilityQueryParams.toString()}`);
      setUtilityPoints(utilityRes.data);
    } catch (err) {
      console.error('Failed to fetch map data:', err);
      setError('Failed to load map data. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [
    searchQuery,
    selectedPropertyType,
    propertyStatusFilter,
    minRentalPrice,
    maxRentalPrice,
    minBedrooms,
    maxBedrooms,
    selectedUtilityType,
    utilityStatusFilter,
    sortBy,
    sortOrder
  ]);

  useEffect(() => {
    fetchMapData();

    // Setup WebSocket connection
    const socket = io(SOCKET_SERVER_URL);

    socket.on('connect', () => {
      console.log('Connected to WebSocket server');
    });

    socket.on('utilityStatusUpdate', (updatedUtility) => {
      console.log('Received real-time utility update:', updatedUtility);
      setUtilityPoints(prevUtilityPoints =>
        prevUtilityPoints.map(point =>
          point._id === updatedUtility._id ? { ...point, status: updatedUtility.status } : point
        )
      );
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
    });

    // Clean up WebSocket connection on component unmount
    return () => {
      socket.disconnect();
    };
  }, [fetchMapData]); // Re-run fetchMapData when filter/sort dependencies change


  // Derived state for filtered items (no longer directly filters in frontend, but reflects backend results)
  // This memo just ensures we use the properties/utilities arrays from state.
  const filteredMapItems = useMemo(() => {
    // The actual filtering is now primarily handled by the backend's fetchMapData
    // based on the query parameters.
    return { properties: properties, utilities: utilityPoints };
  }, [properties, utilityPoints]);


  // Fly to single search result
  useEffect(() => {
    const { properties: currentProps, utilities: currentUtils } = filteredMapItems;
    if (currentProps.length === 1 && currentUtils.length === 0) {
      const { latitude, longitude } = currentProps[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } else if (currentUtils.length === 1 && currentProps.length === 0) {
      const { latitude, longitude } = currentUtils[0];
      if (mapRef.current && latitude && longitude) {
        mapRef.current.flyTo([latitude, longitude], ESTATE_ZOOM, { duration: 1 });
      }
    }
  }, [filteredMapItems]);


  const handleMapClick = useCallback(async (latlng) => {
    setNewMarkerPos(latlng);
    setAddFormData(prev => ({
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setReportOnNavigationData(prev => ({ // Set location for report if map is clicked
      ...prev,
      latitude: latlng.lat,
      longitude: latlng.lng,
    }));
    setUpdateNavigationData(prev => ({ // Set location for update if map is clicked
        ...prev,
        latitude: latlng.lat,
        longitude: latlng.lng,
    }));
    setGeocodingError('');
    setGeocodingLoading(true);
    try {
      const result = await reverseGeocode(latlng.lat, latlng.lng);
      setAddFormData(prev => ({ ...prev, address: result.formattedAddress || '' }));
    } catch (err) {
      console.warn('Reverse geocoding failed for click:', err.message);
      setGeocodingError('Could not get address for this location.');
      setAddFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setGeocodingLoading(false);
    }
    setShowAddForm(true);
  }, []);

  const handleAddFormChange = (e) => {
    const { name, value } = e.target;
    setAddFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleReportFormChange = (e) => {
    const { name, value } = e.target;
    setReportOnNavigationData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleUpdateFormChange = (e) => {
    const { name, value } = e.target;
    setUpdateNavigationData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleGeocodeAddress = async () => {
    setGeocodingError('');
    setGeocodingLoading(true);
    if (!addFormData.address) {
      setGeocodingError('Please enter an address to geocode.');
      setGeocodingLoading(false);
      return;
    }
    try {
      const result = await geocode(addFormData.address);
      setNewMarkerPos([result.latitude, result.longitude]);
      setAddFormData(prev => ({
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      setReportOnNavigationData(prev => ({ // Set location for report if address is geocoded
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      setUpdateNavigationData(prev => ({ // Set location for update if address is geocoded
        ...prev,
        latitude: result.latitude,
        longitude: result.longitude,
      }));
      if (mapRef.current) {
        mapRef.current.flyTo([result.latitude, result.longitude], ESTATE_ZOOM, { duration: 1 });
      }
    } catch (err) {
      setGeocodingError(err.message || 'Geocoding failed for this address.');
      setNewMarkerPos(null);
      setAddFormData(prev => ({ ...prev, latitude: '', longitude: '' }));
      setReportOnNavigationData(prev => ({ ...prev, latitude: '', longitude: '' })); // Clear report location too
      setUpdateNavigationData(prev => ({ ...prev, latitude: '', longitude: '' })); // Clear update location too
    } finally {
      setGeocodingLoading(false);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!newMarkerPos || !addFormData.latitude || !addFormData.longitude) {
        setError('Please click on the map or geocode an address to set the location.');
        setLoading(false);
        return;
    }

    try {
      if (addFormType === 'property') {
        const propertyData = {
          address: addFormData.address,
          type: addFormData.type,
          bedrooms: addFormData.bedrooms ? parseInt(addFormData.bedrooms) : undefined,
          bathrooms: addFormData.bathrooms ? parseInt(addFormData.bathrooms) : undefined,
          squareFootage: addFormData.squareFootage ? parseInt(addFormData.squareFootage) : undefined,
          rentalPrice: addFormData.rentalPrice ? parseFloat(addFormData.rentalPrice) : undefined,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: 'vacant',
        };
        if (!propertyData.address || !propertyData.type || !propertyData.squareFootage) {
          throw new Error('Address, Type, and Square Footage are required for a property.');
        }
        await api.post('/properties', propertyData);
      } else {
        const utilityData = {
          name: addFormData.name,
          type: addFormData.type,
          latitude: addFormData.latitude,
          longitude: addFormData.longitude,
          status: addFormData.status,
        };
        if (!utilityData.name || !utilityData.type) {
            throw new Error('Name and Type are required for a utility point.');
        }
        await api.post('/api/utilities', utilityData);
      }
      
      await fetchMapData(); // Re-fetch data with new filters
      setNewMarkerPos(null);
      setShowAddForm(false);
      setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
      setError('');
      setGeocodingError('');
    } catch (err) {
      console.error('Failed to add new point:', err.response?.data?.message || err.message);
      setError(err.response?.data?.message || err.message || 'Failed to add. Ensure all fields are correct and you have permission.');
    } finally {
      setLoading(false);
    }
  };

  const estateBoundaryGeoJSON = useMemo(() => ({
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: { name: "Estate Boundary", description: "Main perimeter of the estate" },
        geometry: {
          type: "Polygon",
          coordinates: [[
            [8.67, 9.08],
            [8.70, 9.08],
            [8.70, 9.10],
            [8.67, 9.10],
            [8.67, 9.08]
          ]]
        }
      }
    ]
  }), []);

  // Extract unique property and utility types for filter dropdowns
  const uniquePropertyTypes = useMemo(() => {
    const types = new Set(properties.map(p => p.type)); // Still based on *all* fetched properties to show all options
    return ['all', ...Array.from(types).sort()];
  }, [properties]);

  const uniqueUtilityTypes = useMemo(() => {
    const types = new Set(utilityPoints.map(u => u.type)); // Still based on *all* fetched utilities
    return ['all', ...Array.from(types).sort()];
  }, [utilityPoints]);


  // Handle Directions Submission
  const handleGetDirections = async (e) => {
    e.preventDefault();
    setDirectionsLoading(true);
    setDirectionsError('');
    setDirectionsResult(null);
    setNavigationResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error


    if (!directionsDestination) {
      setDirectionsError('Destination is required for directions.');
      setDirectionsLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/directions', {
        origin: directionsOrigin || 'MY_LOCATION',
        destination: directionsDestination,
        travelMode: directionsTravelMode,
      }, config);

      setDirectionsResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
        setShowStopNavigationButton(true); // Show stop button when a route is active
      } else {
        setCurrentRouteId(null);
        setShowStopNavigationButton(false);
      }

    } catch (err) {
      console.error('Error getting directions:', err.response?.data?.message || err.message);
      setDirectionsError(err.response?.data?.message || err.message || 'Failed to get directions. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
      setShowStopNavigationButton(false);
    } finally {
      setDirectionsLoading(false);
    }
  };

  // Handle Navigation Submission
  const handleStartNavigation = async (e) => {
    e.preventDefault();
    setNavigationLoading(true);
    setNavigationError('');
    setNavigationResult(null);
    setDirectionsResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!navigationDestination) {
      setNavigationError('Destination is required to start navigation.');
      setNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/navigate', {
        destination: navigationDestination,
        travelMode: navigationTravelMode,
      }, config);

      setNavigationResult(response.data);
      // Store the routeId if available
      if (response.data.routes && response.data.routes.length > 0) {
        setCurrentRouteId(response.data.routes[0].routeId);
        setShowStopNavigationButton(true); // Show stop button when a route is active
      } else {
        setCurrentRouteId(null);
        setShowStopNavigationButton(false);
      }

      if (response.data.mapUrl) {
        window.open(response.data.mapUrl, '_blank');
      } else if (response.data.routes && response.data.routes.length > 0 && response.data.routes[0].url) {
         window.open(response.data.routes[0].url, '_blank');
      } else {
          setNavigationError('Navigation started, but no map URL provided. Check Google Maps directly.');
      }

    } catch (err) {
      console.error('Error starting navigation:', err.response?.data?.message || err.message);
      setNavigationError(err.response?.data?.message || err.message || 'Failed to start navigation. Please check inputs.');
      setCurrentRouteId(null); // Clear routeId on error
      setShowStopNavigationButton(false);
    } finally {
      setNavigationLoading(false);
    }
  };

  // Handle Search Along Route Submission
  const handleSearchAlongRoute = async (e) => {
    e.preventDefault();
    setSearchAlongRouteLoading(true);
    setSearchAlongRouteError('');
    setSearchAlongRouteResults(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!searchAlongRouteQuery) {
      setSearchAlongRouteError('Search query is required.');
      setSearchAlongRouteLoading(false);
      return;
    }
    if (!currentRouteId) {
      setSearchAlongRouteError('No active route found. Please get directions or start navigation first.');
      setSearchAlongRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/search-along-route', {
        query: searchAlongRouteQuery,
        routeId: currentRouteId,
      }, config);

      setSearchAlongRouteResults(response.data);

    } catch (err) {
      console.error('Error searching along route:', err.response?.data?.message || err.message);
      setSearchAlongRouteError(err.response?.data?.message || err.message || 'Failed to search along route. Ensure a route is active.');
    } finally {
      setSearchAlongRouteLoading(false);
    }
  };

  // Handle Analyze Route Submission
  const handleAnalyzeRoute = async () => {
    setAnalyzeRouteLoading(true);
    setAnalyzeRouteError('');
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!currentRouteId) {
      setAnalyzeRouteError('No active route found to analyze. Please get directions or start navigation first.');
      setAnalyzeRouteLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/analyze-route', {
        routeId: currentRouteId,
      }, config);

      setAnalyzeRouteResult(response.data);

    } catch (err) {
      console.error('Error analyzing route:', err.response?.data?.message || err.message);
      setAnalyzeRouteError(err.response?.data?.message || err.message || 'Failed to analyze route. Ensure a route is active.');
    } finally {
      setAnalyzeRouteLoading(false);
    }
  };

  // Handle Report on Navigation Submission
  const handleReportOnNavigation = async (e) => {
    e.preventDefault();
    setReportOnNavigationLoading(true);
    setReportOnNavigationError('');
    setReportOnNavigationResult(null);
    setUpdateNavigationResult(null);
    setUpdateNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!currentRouteId) {
      setReportOnNavigationError('No active route found to report on. Please get directions or start navigation first.');
      setReportOnNavigationLoading(false);
      return;
    }
    if (!reportOnNavigationData.eventType || !reportOnNavigationData.description) {
      setReportOnNavigationError('Event Type and Description are required.');
      setReportOnNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const payload = {
        routeId: currentRouteId,
        event_type: reportOnNavigationData.eventType,
        description: reportOnNavigationData.description,
      };

      // Only add location if both latitude and longitude are provided
      if (reportOnNavigationData.latitude && reportOnNavigationData.longitude) {
        payload.latitude = parseFloat(reportOnNavigationData.latitude);
        payload.longitude = parseFloat(reportOnNavigationData.longitude);
      }

      const response = await api.post('/api/map/report-on-navigation', payload, config);

      setReportOnNavigationResult(response.data);
      // Optionally clear form after successful report
      setReportOnNavigationData({ eventType: '', description: '', latitude: '', longitude: '' });

    } catch (err) {
      console.error('Error reporting on navigation:', err.response?.data?.message || err.message);
      setReportOnNavigationError(err.response?.data?.message || err.message || 'Failed to report incident. Please try again.');
    } finally {
      setReportOnNavigationLoading(false);
    }
  };

  // Handle Update Navigation Submission
  const handleUpdateNavigation = async (e) => {
    e.preventDefault();
    setUpdateNavigationLoading(true);
    setUpdateNavigationError('');
    setUpdateNavigationResult(null);
    setReportOnNavigationResult(null);
    setReportOnNavigationError('');
    setStopNavigationResult(null); // Clear stop result
    setStopNavigationError(''); // Clear stop error

    if (!currentRouteId) {
      setUpdateNavigationError('No active route found to update. Please get directions or start navigation first.');
      setUpdateNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };

      const payload = {
        routeId: currentRouteId,
      };

      if (updateNavigationData.trafficConditions) {
        payload.traffic_conditions = updateNavigationData.trafficConditions;
      }
      // For road_closures and events, assuming comma-separated string for simplicity
      // In a real app, you'd likely use a more structured input (e.g., array of objects)
      if (updateNavigationData.roadClosures) {
        payload.road_closures = updateNavigationData.roadClosures.split(',').map(item => item.trim());
      }
      if (updateNavigationData.events) {
        payload.events = updateNavigationData.events.split(',').map(item => item.trim());
      }
      // Only add location if both latitude and longitude are provided
      if (updateNavigationData.latitude && updateNavigationData.longitude) {
        payload.current_location = {
          latitude: parseFloat(updateNavigationData.latitude),
          longitude: parseFloat(updateNavigationData.longitude),
        };
      }

      const response = await api.post('/api/map/update-navigation', payload, config);

      setUpdateNavigationResult(response.data);
      // Optionally clear form after successful update, or keep data to show what was sent
      // setUpdateNavigationData({ trafficConditions: '', roadClosures: '', events: '', latitude: '', longitude: '' });

    } catch (err) {
      console.error('Error updating navigation:', err.response?.data?.message || err.message);
      setUpdateNavigationError(err.response?.data?.message || err.message || 'Failed to update navigation. Please try again.');
    } finally {
      setUpdateNavigationLoading(false);
    }
  };

  // Handle Stop Navigation
  const handleStopNavigation = async () => {
    setStopNavigationLoading(true);
    setStopNavigationError('');
    setStopNavigationResult(null);
    setDirectionsResult(null); // Clear directions/navigation results on stop
    setNavigationResult(null);
    setSearchAlongRouteResults(null);
    setAnalyzeRouteResult(null);
    setReportOnNavigationResult(null);
    setUpdateNavigationResult(null);

    if (!currentRouteId) {
      setStopNavigationError('No active navigation to stop.');
      setStopNavigationLoading(false);
      return;
    }

    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      const response = await api.post('/api/map/stop-navigation', {}, config); // No body needed for stop_navigation

      setStopNavigationResult(response.data);
      setCurrentRouteId(null); // Clear the route ID as navigation has stopped
      setShowStopNavigationButton(false); // Hide the stop button
    } catch (err) {
      console.error('Error stopping navigation:', err.response?.data?.message || err.message);
      setStopNavigationError(err.response?.data?.message || err.message || 'Failed to stop navigation. Please try again.');
    } finally {
      setStopNavigationLoading(false);
    }
  };


  // Function to render the route on the map using GeoJSON (if available from API)
  const renderRouteOnMap = useMemo(() => {
    if (!directionsResult || !directionsResult.routes || directionsResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Route Summary</h3>
        {directionsResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Distance:</strong> {route.distance}</p>
            <p><strong>Duration:</strong> {route.duration}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Google Maps</a></p>
          </div>
        ))}
      </div>
    );
  }, [directionsResult]);

  // Render navigation result summary (optional, as navigation typically redirects)
  const renderNavigationSummary = useMemo(() => {
    if (!navigationResult || !navigationResult.routes || navigationResult.routes.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000]">
        <h3 className="font-semibold text-primary-DEFAULT">Navigation Started!</h3>
        {navigationResult.routes.map((route, index) => (
          <div key={index} className="text-sm text-text-secondary mb-2">
            <p><strong>Destination:</strong> {route.endAddress}</p>
            <p><strong>Estimated Duration:</strong> {route.duration}</p>
            <p><strong>Estimated Distance:</strong> {route.distance}</p>
            {route.trafficReport && route.trafficReport.summary && (
              <p><strong>Traffic:</strong> {route.trafficReport.summary}</p>
            )}
            <p className="mt-2 text-green-600 font-medium">Redirecting to Google Maps...</p>
            <p><a href={route.url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Click here if not redirected</a></p>
          </div>
        ))}
      </div>
    );
  }, [navigationResult]);

  // Render search along route results
  const renderSearchAlongRouteResults = useMemo(() => {
    if (!searchAlongRouteResults || !searchAlongRouteResults.places || searchAlongRouteResults.places.length === 0) {
      return null;
    }

    return (
      <div className="absolute top-4 right-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-xs">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Places Along Route ({searchAlongRouteResults.query})</h3>
        {searchAlongRouteResults.places.map((place, index) => (
          <div key={place.id || index} className="text-sm text-text-secondary mb-3 border-b pb-2 last:border-b-0 last:pb-0">
            <p className="font-medium text-text-DEFAULT">{place.name}</p>
            <p>{place.address}</p>
            {searchAlongRouteResults.detours && searchAlongRouteResults.detours[index] && (
              <p>Detour: {searchAlongRouteResults.detours[index].detourDuration} ({searchAlongRouteResults.detours[index].detourDistance})</p>
            )}
            {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
            {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
          </div>
        ))}
      </div>
    );
  }, [searchAlongRouteResults]);

  // Render analyze route results
  const renderAnalyzeRouteResults = useMemo(() => {
    if (!analyzeRouteResult) {
      return null;
    }

    return (
      <div className="absolute bottom-4 left-4 bg-white p-3 rounded-lg shadow-md z-[1000] max-w-sm">
        <h3 className="font-semibold text-primary-DEFAULT mb-2">Route Analysis</h3>
        <div className="text-sm text-text-secondary">
          {analyzeRouteResult.traffic_conditions && (
            <p><strong>Traffic:</strong> {analyzeRouteResult.traffic_conditions}</p>
          )}
          {analyzeRouteResult.road_closures && analyzeRouteResult.road_closures.length > 0 && (
            <div>
              <p className="font-medium mt-2">Road Closures:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.road_closures.map((closure, index) => (
                  <li key={index}>{closure.description} (Impact: {closure.impact})</li>
                ))}
              </ul>
            </div>
          )}
          {analyzeRouteResult.events && analyzeRouteResult.events.length > 0 && (
            <div>
              <p className="font-medium mt-2">Events:</p>
              <ul className="list-disc list-inside ml-4">
                {analyzeRouteResult.events.map((event, index) => (
                  <li key={index}>{event.description} (Type: {event.type})</li>
                ))}
              </ul>
            </div>
          )}
          {!analyzeRouteResult.traffic_conditions &&
           (!analyzeRouteResult.road_closures || analyzeRouteResult.road_closures.length === 0) &&
           (!analyzeRouteResult.events || analyzeRouteResult.events.length === 0) && (
            <p>No specific incidents or events reported for this route at the moment.</p>
          )}
        </div>
      </div>
    );
  }, [analyzeRouteResult]);

  // Render report on navigation results (simple confirmation)
  const renderReportOnNavigationResult = useMemo(() => {
    if (!reportOnNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Report Submitted Successfully!</p>
        <p className="text-sm">Confirmation: {reportOnNavigationResult.status || 'Report received.'}</p>
      </div>
    );
  }, [reportOnNavigationResult]);

  // Render update navigation results (simple confirmation)
  const renderUpdateNavigationResult = useMemo(() => {
    if (!updateNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Navigation Updated Successfully!</p>
        <p className="text-sm">Response: {updateNavigationResult.status || JSON.stringify(updateNavigationResult)}</p>
      </div>
    );
  }, [updateNavigationResult]);

  // Render stop navigation results (simple confirmation)
  const renderStopNavigationResult = useMemo(() => {
    if (!stopNavigationResult) {
      return null;
    }
    return (
      <div className="absolute bottom-4 right-4 bg-gray-100 border border-gray-400 text-gray-700 px-4 py-3 rounded relative shadow-md z-[1000] max-w-sm">
        <p className="font-semibold">Navigation Stopped!</p>
        <p className="text-sm">{stopNavigationResult.message || 'Navigation session has ended.'}</p>
      </div>
    );
  }, [stopNavigationResult]);


  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] p-4 md:p-8">
      <div className="max-w-7xl mx-auto w-full bg-background-paper p-6 rounded-lg shadow-xl flex-grow flex flex-col">
        <h1 className="text-3xl font-bold text-primary-dark mb-4 text-center">Interactive Estate Map</h1>
        {(error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError || reportOnNavigationError || updateNavigationError || stopNavigationError) && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{error || geocodingError || directionsError || navigationError || searchAlongRouteError || analyzeRouteError || reportOnNavigationError || updateNavigationError || stopNavigationError}</span>
          </div>
        )}

        {/* Search Bar and Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <input
            type="text"
            placeholder="Search all items (address, type, name)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            onClick={() => {
              setNewMarkerPos(null);
              setShowAddForm(!showAddForm);
              setAddFormType('property');
              setAddFormData({ name: '', type: '', latitude: '', longitude: '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
              setGeocodingError('');
              // Hide other forms
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-accent text-white rounded-md hover:bg-emerald-600 transition-colors duration-300 shadow"
          >
            {showAddForm ? 'Cancel Add' : 'Add New Item'}
          </button>
          <button
            onClick={() => {
              setShowDirectionsForm(!showDirectionsForm);
              setDirectionsError('');
              setDirectionsResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300 shadow"
          >
            {showDirectionsForm ? 'Cancel Directions' : 'Get Directions'}
          </button>
          <button
            onClick={() => {
              setShowNavigationForm(!showNavigationForm);
              setNavigationError('');
              setNavigationResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors duration-300 shadow"
          >
            {showNavigationForm ? 'Cancel Navigation' : 'Start Navigation'}
          </button>
          <button
            onClick={() => {
              setShowSearchAlongRouteForm(!showSearchAlongRouteForm);
              setSearchAlongRouteError('');
              setSearchAlongRouteResults(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors duration-300 shadow"
          >
            {showSearchAlongRouteForm ? 'Cancel Search' : 'Search Along Route'}
          </button>
           <button
            onClick={() => {
              setShowAnalyzeRouteForm(!showAnalyzeRouteForm);
              setAnalyzeRouteError('');
              setAnalyzeRouteResult(null);
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowReportOnNavigationForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors duration-300 shadow"
          >
            {showAnalyzeRouteForm ? 'Cancel Analysis' : 'Analyze Route'}
          </button>
          <button
            onClick={() => {
              setShowReportOnNavigationForm(!showReportOnNavigationForm);
              setReportOnNavigationError('');
              setReportOnNavigationResult(null);
              setReportOnNavigationData({ eventType: '', description: '', latitude: '', longitude: '' }); // Reset form data
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowUpdateNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-300 shadow"
          >
            {showReportOnNavigationForm ? 'Cancel Report' : 'Report Incident'}
          </button>
          <button
            onClick={() => {
              setShowUpdateNavigationForm(!showUpdateNavigationForm);
              setUpdateNavigationError('');
              setUpdateNavigationResult(null);
              setUpdateNavigationData({ trafficConditions: '', roadClosures: '', events: '', latitude: '', longitude: '' }); // Reset form data
              // Hide other forms
              setShowAddForm(false);
              setShowDirectionsForm(false);
              setShowNavigationForm(false);
              setShowSearchAlongRouteForm(false);
              setShowAnalyzeRouteForm(false);
              setShowReportOnNavigationForm(false);
            }}
            className="whitespace-nowrap px-6 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition-colors duration-300 shadow"
          >
            {showUpdateNavigationForm ? 'Cancel Update' : 'Update Navigation'}
          </button>
          {showStopNavigationButton && ( // Only show if a route is active
            <button
              onClick={handleStopNavigation}
              className={`whitespace-nowrap px-6 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors duration-300 shadow ${
                stopNavigationLoading ? 'cursor-not-allowed opacity-70' : ''
              }`}
              disabled={stopNavigationLoading || !currentRouteId}
            >
              {stopNavigationLoading ? 'Stopping...' : 'Stop Navigation'}
            </button>
          )}
        </div>

        {/* Filter/Layer Control Section */}
        <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Existing Show Layers */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Show Layers:</label>
            <div className="flex items-center space-x-4">
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showProperties}
                  onChange={(e) => setShowProperties(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Properties</span>
              </label>
              <label className="inline-flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-5 w-5 text-primary-DEFAULT rounded"
                  checked={showUtilities}
                  onChange={(e) => setShowUtilities(e.target.checked)}
                />
                <span className="ml-2 text-text-DEFAULT">Utilities</span>
              </label>
            </div>
          </div>

          {/* Existing Property Type Filter */}
          <div>
            <label htmlFor="propertyTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Properties by Type:</label>
            <select
              id="propertyTypeFilter"
              value={selectedPropertyType}
              onChange={(e) => setSelectedPropertyType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniquePropertyTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Property Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* NEW: Property Status Filter */}
          <div>
            <label htmlFor="propertyStatusFilter" className="block text-sm font-medium text-text-secondary mb-1">Property Status:</label>
            <select
              id="propertyStatusFilter"
              value={propertyStatusFilter}
              onChange={(e) => setPropertyStatusFilter(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="vacant">Vacant</option>
              <option value="occupied">Occupied</option>
              <option value="under_renovation">Under Renovation</option>
            </select>
          </div>

          {/* NEW: Rental Price Range */}
          <div>
            <label htmlFor="minRentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Min Rental Price:</label>
            <input
              type="number"
              id="minRentalPrice"
              value={minRentalPrice}
              onChange={(e) => setMinRentalPrice(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              placeholder="e.g., 50000"
            />
          </div>
          <div>
            <label htmlFor="maxRentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Max Rental Price:</label>
            <input
              type="number"
              id="maxRentalPrice"
              value={maxRentalPrice}
              onChange={(e) => setMaxRentalPrice(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              placeholder="e.g., 200000"
            />
          </div>

          {/* NEW: Bedrooms Range */}
          <div>
            <label htmlFor="minBedrooms" className="block text-sm font-medium text-text-secondary mb-1">Min Bedrooms:</label>
            <input
              type="number"
              id="minBedrooms"
              value={minBedrooms}
              onChange={(e) => setMinBedrooms(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              placeholder="e.g., 2"
            />
          </div>
          <div>
            <label htmlFor="maxBedrooms" className="block text-sm font-medium text-text-secondary mb-1">Max Bedrooms:</label>
            <input
              type="number"
              id="maxBedrooms"
              value={maxBedrooms}
              onChange={(e) => setMaxBedrooms(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              placeholder="e.g., 4"
            />
          </div>

          {/* Existing Utility Type Filter */}
          <div>
            <label htmlFor="utilityTypeFilter" className="block text-sm font-medium text-text-secondary mb-1">Filter Utilities by Type:</label>
            <select
              id="utilityTypeFilter"
              value={selectedUtilityType}
              onChange={(e) => setSelectedUtilityType(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              {uniqueUtilityTypes.map(type => (
                <option key={type} value={type}>
                  {type === 'all' ? 'All Utility Types' : type.replace(/_/g, ' ').charAt(0).toUpperCase() + type.replace(/_/g, ' ').slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* NEW: Utility Status Filter */}
          <div>
            <label htmlFor="utilityStatusFilter" className="block text-sm font-medium text-text-secondary mb-1">Utility Status:</label>
            <select
              id="utilityStatusFilter"
              value={utilityStatusFilter}
              onChange={(e) => setUtilityStatusFilter(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="operational">Operational</option>
              <option value="under_maintenance">Under Maintenance</option>
              <option value="faulty">Faulty</option>
            </select>
          </div>

          {/* NEW: Sort By */}
          <div>
            <label htmlFor="sortBy" className="block text-sm font-medium text-text-secondary mb-1">Sort By:</label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              <option value="createdAt">Date Added</option>
              <option value="rentalPrice">Rental Price (Properties)</option>
              <option value="bedrooms">Bedrooms (Properties)</option>
              <option value="name">Name (Utilities)</option>
              <option value="type">Type</option>
              <option value="status">Status</option>
            </select>
          </div>

          {/* NEW: Sort Order */}
          <div>
            <label htmlFor="sortOrder" className="block text-sm font-medium text-text-secondary mb-1">Sort Order:</label>
            <select
              id="sortOrder"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
            >
              <option value="desc">Descending</option>
              <option value="asc">Ascending</option>
            </select>
          </div>

          {/* Apply Filters Button (triggers fetchMapData) */}
          <div className="md:col-span-full flex justify-end">
            <button
              onClick={fetchMapData}
              className="px-6 py-2 bg-primary-DEFAULT text-white rounded-md hover:bg-primary-dark transition-colors duration-300 shadow"
              disabled={loading}
            >
              {loading ? 'Applying...' : 'Apply Filters'}
            </button>
          </div>
        </div>


        {/* Add New Item Form (Conditional) */}
        {showAddForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">
              Add New {addFormType === 'property' ? 'Property' : 'Utility Point'}
            </h3>
            <div className="mb-4">
              <label htmlFor="itemTypeSelect" className="block text-sm font-medium text-text-secondary mb-1">Select Type to Add:</label>
              <select
                id="itemTypeSelect"
                value={addFormType}
                onChange={(e) => {
                  setAddFormType(e.target.value);
                  setAddFormData({ name: '', type: '', latitude: newMarkerPos?.lat || '', longitude: newMarkerPos?.lng || '', address: '', bedrooms: '', bathrooms: '', squareFootage: '', rentalPrice: '', status: 'operational' });
                  setGeocodingError('');
                }}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
              >
                <option value="property">Property</option>
                <option value="utility">Utility Point</option>
              </select>
            </div>

            <p className="text-sm text-text-secondary mb-3">
              Enter an address and click "Geocode" OR click on the map to set the location.
            </p>
            <form onSubmit={handleAddSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {addFormType === 'property' ? (
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="address" className="block text-sm font-medium text-text-secondary mb-1">Address</label>
                    <div className="flex gap-2">
                      <input type="text" name="address" required value={addFormData.address} onChange={handleAddFormChange}
                        className="flex-grow px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                      />
                      <button
                        type="button"
                        onClick={handleGeocodeAddress}
                        disabled={geocodingLoading || !addFormData.address}
                        className={`px-4 py-2 rounded-md text-sm font-medium text-white ${
                          geocodingLoading || !addFormData.address ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'
                        }`}
                      >
                        {geocodingLoading ? 'Geocoding...' : 'Geocode'}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="propertyType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., residential, commercial)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="squareFootage" className="block text-sm font-medium text-text-secondary mb-1">Square Footage</label>
                    <input type="number" name="squareFootage" required value={addFormData.squareFootage} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   <div>
                    <label htmlFor="bedrooms" className="block text-sm font-medium text-text-secondary mb-1">Bedrooms (for residential)</label>
                    <input type="number" name="bedrooms" value={addFormData.bedrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="bathrooms" className="block text-sm font-medium text-text-secondary mb-1">Bathrooms (for residential)</label>
                    <input type="number" name="bathrooms" value={addFormData.bathrooms} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="rentalPrice" className="block text-sm font-medium text-text-secondary mb-1">Rental Price (optional)</label>
                    <input type="number" name="rentalPrice" value={addFormData.rentalPrice} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                </>
              ) : ( // Utility Form
                <>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityName" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                    <input type="text" name="name" required value={addFormData.name} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="utilityType" className="block text-sm font-medium text-text-secondary mb-1">Type (e.g., water_pump, transformer)</label>
                    <input type="text" name="type" required value={addFormData.type} onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    />
                  </div>
                   {/* Add status selection for utility points if you want to manually set initial status */}
                  <div className="md:col-span-2">
                    <label htmlFor="utilityStatus" className="block text-sm font-medium text-text-secondary mb-1">Status</label>
                    <select
                      name="status"
                      value={addFormData.status}
                      onChange={handleAddFormChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                    >
                      <option value="operational">Operational</option>
                      <option value="under_maintenance">Under Maintenance</option>
                      <option value="faulty">Faulty</option>
                    </select>
                  </div>
                </>
              )}
              {/* Common Lat/Lng fields - now read-only */}
              <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" name="latitude" required readOnly value={addFormData.latitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" name="longitude" required readOnly value={addFormData.longitude}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100 shadow-sm sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    loading || geocodingLoading || !newMarkerPos ? 'bg-primary-light cursor-not-allowed' : 'bg-primary-DEFAULT hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-DEFAULT'
                  }`}
                  disabled={loading || geocodingLoading || !newMarkerPos}
                >
                  {loading ? 'Adding...' : 'Add Item to Map'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Directions Form (Conditional) */}
        {showDirectionsForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Get Directions</h3>
            <form onSubmit={handleGetDirections} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="directionsOrigin" className="block text-sm font-medium text-text-secondary mb-1">Origin (e.g., "MY_LOCATION", "Estate Gate", or an address)</label>
                <input type="text" id="directionsOrigin" value={directionsOrigin} onChange={(e) => setDirectionsOrigin(e.target.value)}
                  placeholder="e.g., MY_LOCATION"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="directionsDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Plot 15B", "Water Pump A", or an address)</label>
                <input type="text" id="directionsDestination" required value={directionsDestination} onChange={(e) => setDirectionsDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="travelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="travelMode" value={directionsTravelMode} onChange={(e) => setDirectionsTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    directionsLoading ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-600'
                  }`}
                  disabled={directionsLoading}
                >
                  {directionsLoading ? 'Getting Directions...' : 'Get Directions'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Navigation Form (Conditional) */}
        {showNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Start Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              This will attempt to start live navigation in Google Maps.
            </p>
            <form onSubmit={handleStartNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="navigationDestination" className="block text-sm font-medium text-text-secondary mb-1">Destination (e.g., "Estate Office", "Faulty Transformer", or an address)</label>
                <input type="text" id="navigationDestination" required value={navigationDestination} onChange={(e) => setNavigationDestination(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="navigationTravelMode" className="block text-sm font-medium text-text-secondary mb-1">Travel Mode</label>
                <select id="navigationTravelMode" value={navigationTravelMode} onChange={(e) => setNavigationTravelMode(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="driving">Driving</option>
                  <option value="walking">Walking</option>
                  <option value="bicycling">Bicycling</option>
                  <option value="transit">Transit</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    navigationLoading ? 'bg-purple-300 cursor-not-allowed' : 'bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-600'
                  }`}
                  disabled={navigationLoading}
                >
                  {navigationLoading ? 'Starting Navigation...' : 'Start Navigation'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Search Along Route Form (Conditional) */}
        {showSearchAlongRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Search Along Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Requires an active route. Please get directions or start navigation first.
            </p>
            <form onSubmit={handleSearchAlongRoute} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label htmlFor="searchAlongRouteQuery" className="block text-sm font-medium text-text-secondary mb-1">Search Query (e.g., "water pump", "gas station", "restaurant")</label>
                <input type="text" id="searchAlongRouteQuery" required value={searchAlongRouteQuery} onChange={(e) => setSearchAlongRouteQuery(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    searchAlongRouteLoading || !currentRouteId ? 'bg-orange-300 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-600'
                  }`}
                  disabled={searchAlongRouteLoading || !currentRouteId}
                >
                  {searchAlongRouteLoading ? 'Searching...' : 'Search Along Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {/* Analyze Route Form (Conditional - simplified, just a button) */}
        {showAnalyzeRouteForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Analyze Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Get real-time traffic, road closures, and event information for the active route.
            </p>
            <div className="md:col-span-2">
                <button
                  type="button" // Use type="button" to prevent form submission
                  onClick={handleAnalyzeRoute}
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    analyzeRouteLoading || !currentRouteId ? 'bg-green-300 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600'
                  }`}
                  disabled={analyzeRouteLoading || !currentRouteId}
                >
                  {analyzeRouteLoading ? 'Analyzing...' : 'Analyze Current Route'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
          </div>
        )}

        {/* Report on Navigation Form (Conditional) */}
        {showReportOnNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Report Incident on Route</h3>
            <p className="text-sm text-text-secondary mb-3">
              Report an event or issue along the currently active route.
            </p>
            <form onSubmit={handleReportOnNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="eventType" className="block text-sm font-medium text-text-secondary mb-1">Event Type</label>
                <select id="eventType" name="eventType" required value={reportOnNavigationData.eventType} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                >
                  <option value="">Select Event Type</option>
                  <option value="traffic_jam">Traffic Jam</option>
                  <option value="road_closure">Road Closure</option>
                  <option value="accident">Accident</option>
                  <option value="construction">Construction</option>
                  <option value="hazard">Hazard</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label htmlFor="description" className="block text-sm font-medium text-text-secondary mb-1">Description</label>
                <textarea id="description" name="description" required value={reportOnNavigationData.description} onChange={handleReportFormChange}
                  rows="3"
                  placeholder="Briefly describe the incident (e.g., 'Heavy traffic near market', 'Pothole on main road')"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                ></textarea>
              </div>
              {/* Optional: Location fields for the report */}
              <p className="md:col-span-2 text-sm text-text-secondary mb-1">
                (Optional) Click on the map to set the precise location of the incident, or manually enter coordinates.
              </p>
              <div>
                <label htmlFor="reportLatitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" id="reportLatitude" name="latitude" value={reportOnNavigationData.latitude} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="reportLongitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" id="reportLongitude" name="longitude" value={reportOnNavigationData.longitude} onChange={handleReportFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    reportOnNavigationLoading || !currentRouteId ? 'bg-red-300 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600'
                  }`}
                  disabled={reportOnNavigationLoading || !currentRouteId}
                >
                  {reportOnNavigationLoading ? 'Reporting...' : 'Submit Report'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {/* Update Navigation Form (Conditional) */}
        {showUpdateNavigationForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-xl font-semibold mb-3 text-primary-DEFAULT">Update Navigation</h3>
            <p className="text-sm text-text-secondary mb-3">
              Update the active navigation session with new information. All fields are optional; leave empty to just refresh.
            </p>
            <form onSubmit={handleUpdateNavigation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="trafficConditions" className="block text-sm font-medium text-text-secondary mb-1">Traffic Conditions</label>
                <input type="text" id="trafficConditions" name="trafficConditions" value={updateNavigationData.trafficConditions} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'heavy_traffic', 'clear'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="roadClosures" className="block text-sm font-medium text-text-secondary mb-1">Road Closures (comma-separated)</label>
                <input type="text" id="roadClosures" name="roadClosures" value={updateNavigationData.roadClosures} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'Main Street closed', 'Bridge out on North Rd'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="events" className="block text-sm font-medium text-text-secondary mb-1">Events (comma-separated)</label>
                <input type="text" id="events" name="events" value={updateNavigationData.events} onChange={handleUpdateFormChange}
                  placeholder="e.g., 'Parade on High Street', 'Construction on ring road'"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              {/* Optional: Current Location for the update */}
              <p className="md:col-span-2 text-sm text-text-secondary mb-1">
                (Optional) Update current location. Click on the map or manually enter coordinates.
              </p>
              <div>
                <label htmlFor="updateLatitude" className="block text-sm font-medium text-text-secondary mb-1">Latitude</label>
                <input type="number" step="any" id="updateLatitude" name="latitude" value={updateNavigationData.latitude} onChange={handleUpdateFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="updateLongitude" className="block text-sm font-medium text-text-secondary mb-1">Longitude</label>
                <input type="number" step="any" id="updateLongitude" name="longitude" value={updateNavigationData.longitude} onChange={handleUpdateFormChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-DEFAULT focus:border-primary-DEFAULT sm:text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className={`w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white ${
                    updateNavigationLoading || !currentRouteId ? 'bg-teal-300 cursor-not-allowed' : 'bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-600'
                  }`}
                  disabled={updateNavigationLoading || !currentRouteId}
                >
                  {updateNavigationLoading ? 'Updating...' : 'Update Navigation'}
                </button>
              </div>
              {!currentRouteId && (
                <p className="md:col-span-2 text-red-500 text-sm mt-1">No active route. Please use "Get Directions" or "Start Navigation" first.</p>
              )}
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex-grow flex justify-center items-center">
            <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
            <p className="ml-4 text-lg text-text-secondary">Loading map data...</p>
          </div>
        ) : (
          <div className="flex-grow rounded-lg overflow-hidden shadow-md border border-gray-200 relative">
            <MapContainer
              center={NIGERIA_CENTER}
              zoom={DEFAULT_ZOOM}
              scrollWheelZoom={true}
              className="h-full w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {estateBoundaryGeoJSON && estateBoundaryGeoJSON.features.length > 0 && (
                <GeoJSON
                  data={estateBoundaryGeoJSON}
                  style={() => ({
                    color: '#3b82f6',
                    weight: 3,
                    opacity: 0.7,
                    fillColor: '#60a5fa',
                    fillOpacity: 0.2
                  })}
                  onEachFeature={(feature, layer) => {
                    if (feature.properties && feature.properties.name) {
                      layer.bindPopup(`<strong>${feature.properties.name}</strong><br>${feature.properties.description || ''}`);
                    }
                  }}
                />
              )}

              {/* Marker Cluster Group for Properties */}
              {showProperties && filteredMapItems.properties.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.properties.map((property) => (
                    <Marker
                      key={property._id}
                      position={[property.latitude, property.longitude]}
                      icon={houseMarkerIcon}
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Property: {property.address}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{property.type}</span></p>
                          <p>Status: <span className="capitalize">{property.status?.replace(/_/g, ' ') || 'N/A'}</span></p>
                          {property.bedrooms && <p>Bedrooms: {property.bedrooms}</p>}
                          {property.bathrooms && <p>Bathrooms: {property.bathrooms}</p>}
                          {property.squareFootage && <p>Size: {property.squareFootage} sqft</p>}
                          {property.rentalPrice && <p>Rent: ₦{property.rentalPrice.toLocaleString()}</p>}
                          {property.purchasePrice && <p>Price: ₦{property.purchasePrice.toLocaleString()}</p>}
                          <Link to={`/properties/${property._id}`} className="text-primary-DEFAULT hover:underline mt-2 inline-block">View Details</Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Marker Cluster Group for Utility Points */}
              {showUtilities && filteredMapItems.utilities.length > 0 && (
                <MarkerClusterGroup>
                  {filteredMapItems.utilities.map((utility) => (
                    <Marker
                      key={utility._id}
                      position={[utility.latitude, utility.longitude]}
                      icon={
                        utility.status === 'faulty' ? L.icon({
                            iconUrl: 'https://cdn-icons-png.flaticon.com/512/1000/1000676.png',
                            iconSize: [32, 32], iconAnchor: [16, 32], popupAnchor: [0, -32],
                            className: 'filter brightness-75 hue-rotate-180 saturate-150'
                        }) :
                        utility.type === 'water_pump' ? waterUtilityIcon :
                        utility.type === 'transformer' ? electricityUtilityIcon :
                        L.Icon.Default
                      }
                    >
                      <Popup>
                        <div className="font-semibold text-text-DEFAULT mb-2">Utility: {utility.name}</div>
                        <div className="text-sm text-text-secondary">
                          <p>Type: <span className="capitalize">{utility.type.replace(/_/g, ' ')}</span></p>
                          <p>Status: <span className={`capitalize font-bold ${utility.status === 'faulty' ? 'text-red-600' : utility.status === 'under_maintenance' ? 'text-orange-500' : 'text-green-600'}`}>
                            {utility.status?.replace(/_/g, ' ') || 'N/A'}
                          </span></p>
                          {utility.description && <p>Description: {utility.description}</p>}
                          {utility.lastMaintenance && <p>Last Serviced: {new Date(utility.lastMaintenance).toLocaleDateString()}</p>}
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MarkerClusterGroup>
              )}

              {/* Markers for Search Along Route Results */}
              {searchAlongRouteResults && searchAlongRouteResults.places && searchAlongRouteResults.places.map((place) => (
                <Marker
                  key={place.id}
                  position={[place.latitude, place.longitude]} // Assuming place object has latitude/longitude
                  icon={L.icon({
                    iconUrl: 'https://cdn-icons-png.flaticon.com/512/684/684809.png', // Example: a generic pin icon for found places
                    iconSize: [32, 32],
                    iconAnchor: [16, 32],
                    popupAnchor: [0, -32]
                  })}
                >
                  <Popup>
                    <div className="font-semibold text-text-DEFAULT mb-2">{place.name}</div>
                    <div className="text-sm text-text-secondary">
                      <p>{place.address}</p>
                      {place.rating && <p>Rating: {place.rating} ({place.review_count} reviews)</p>}
                      {place.detourDuration && place.detourDistance && (
                        <p>Detour: {place.detourDuration} ({place.detourDistance})</p>
                      )}
                      {place.map_url && <p><a href={place.map_url} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">View on Map</a></p>}
                    </div>
                  </Popup>
                </Marker>
              ))}


              {newMarkerPos && (
                <Marker position={newMarkerPos} icon={L.icon({
                  iconUrl: 'https://cdn-icons-png.flaticon.com/512/385/385581.png',
                  iconSize: [38, 38],
                  iconAnchor: [19, 38],
                  popupAnchor: [0, -38]
                })}>
                  <Popup>New {addFormType === 'property' ? 'Property' : 'Utility Point'} Location</Popup>
                </Marker>
              )}

              {showAddForm && <LocationMarker onMapClick={handleMapClick} />}
              {showReportOnNavigationForm && <LocationMarker onMapClick={handleMapClick} />}
              {showUpdateNavigationForm && <LocationMarker onMapClick={handleMapClick} />}
            </MapContainer>
            {renderRouteOnMap}
            {renderNavigationSummary}
            {renderSearchAlongRouteResults}
            {renderAnalyzeRouteResults}
            {renderReportOnNavigationResult}
            {renderUpdateNavigationResult}
            {renderStopNavigationResult} {/* Display stop confirmation */}
          </div>
        )}
      </div>
    </div>
  );
}

export default MapPage;



# server/.env

# ... (other existing environment variables)

# Paystack API Keys
PAYSTACK_SECRET_KEY=sk_test_YOUR_PAYSTACK_SECRET_KEY_HERE # e.g., sk_test_xxxxxxxxxxxxxxxxxxxx
PAYSTACK_PUBLIC_KEY=pk_test_YOUR_PAYSTACK_PUBLIC_KEY_HERE # e.g., pk_test_xxxxxxxxxxxxxxxxxxxx





// server/models/Payment.js

const mongoose = require('mongoose');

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

module.exports = mongoose.model('Payment', paymentSchema);





// server/routes/paymentRoutes.js
const express = require('express');
const { protect, authorize } = require('../middleware/authMiddleware');
const { initializePayment, verifyPayment, getPayments } = require('../controllers/paymentController');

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

module.exports = router;



// server/controllers/paymentController.js
const axios = require('axios');
const Payment = require('../models/Payment'); // Adjust path if necessary
const Property = require('../models/Property'); // Needed for populating property details
const Utility = require('../models/Utility');   // Needed for populating utility details

// Paystack API base URL
const PAYSTACK_BASE_URL = 'https://api.paystack.co';

// @desc    Initialize a new payment with Paystack
// @route   POST /api/payments/initialize
// @access  Private
exports.initializePayment = async (req, res, next) => {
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
exports.verifyPayment = async (req, res, next) => {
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
      // const bill = await Bill.findOne({ user: payment.user, _id: payment.billId, isPaid: false });
      // if (bill) {
      //    bill.isPaid = true;
      //    bill.paymentDate = new Date();
      //    await bill.save();
      // }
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
exports.getPayments = async (req, res, next) => {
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




// server/server.js
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const propertyRoutes = require('./routes/propertyRoutes');
const utilityRoutes = require('./routes/utilityRoutes');
const maintenanceRoutes = require('./routes/maintenanceRoutes');
const tenantRoutes = require('./routes/tenantRoutes');
const authRoutes = require('./routes/authRoutes');
const mapRoutes = require('./routes/mapRoutes');
const paymentRoutes = require('./routes/paymentRoutes'); // NEW: Import payment routes
const cors = require('cors');
const { errorHandler } = require('./middleware/errorMiddleware');
const http = require('http');
const { Server } = require('socket.io');

dotenv.config();

connectDB();

const app = express();
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: process.env.NODE_ENV === 'production' ? process.env.CLIENT_URL : ['http://localhost:3000'], // Adjust for your frontend URL
    methods: ['GET', 'POST'],
    credentials: true
  }
});

app.use(express.json()); // Body parser for JSON
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? process.env.CLIENT_URL : ['http://localhost:3000'],
  credentials: true,
}));

// Global Socket.IO instance
app.set('socketio', io);

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });

  // You can add more socket event listeners here if needed for real-time updates
});

// Define Routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/utilities', utilityRoutes);
app.use('/api/maintenance', maintenanceRoutes);
app.use('/api/tenants', tenantRoutes);
app.use('/api/map', mapRoutes);
app.use('/api/payments', paymentRoutes); // NEW: Use payment routes

// Health check endpoint
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Error handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => { // Use server.listen instead of app.listen for Socket.IO
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});



cd client
npm install react-paystack react-router-dom # Ensure react-router-dom is also installed if not already



# client/.env

# ... (other existing environment variables)

# Paystack Public Key
REACT_APP_PAYSTACK_PUBLIC_KEY=pk_test_YOUR_PAYSTACK_PUBLIC_KEY_HERE # e.g., pk_test_xxxxxxxxxxxxxxxxxxxx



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
          {/* <div>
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
          </div> */}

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



// client/src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/common/PrivateRoute';
import AdminRoute from './components/common/AdminRoute';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage/HomePage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import ProfilePage from './pages/Profile/ProfilePage';
import PropertiesPage from './pages/Properties/PropertiesPage';
import PropertyDetailsPage from './pages/Properties/PropertyDetailsPage';
import AddPropertyPage from './pages/Properties/AddPropertyPage';
import EditPropertyPage from './pages/Properties/EditPropertyPage';
import UsersPage from './pages/Users/UsersPage';
import UserDetailsPage from './pages/Users/UserDetailsPage';
import EditUserPage from './pages/Users/EditUserPage';
import UtilitiesPage from './pages/Utilities/UtilitiesPage';
import UtilityDetailsPage from './pages/Utilities/UtilityDetailsPage';
import AddUtilityPage from './pages/Utilities/AddUtilityPage';
import EditUtilityPage from './pages/Utilities/EditUtilityPage';
import MaintenanceRequestsPage from './pages/Maintenance/MaintenanceRequestsPage';
import MaintenanceRequestDetailsPage from './pages/Maintenance/MaintenanceRequestDetailsPage';
import AddMaintenanceRequestPage from './pages/Maintenance/AddMaintenanceRequestPage';
import EditMaintenanceRequestPage from './pages/Maintenance/EditMaintenanceRequestPage';
import MapPage from './pages/Map/MapPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import PaymentPage from './pages/Payment/PaymentPage'; // NEW: Import PaymentPage

function App() {
  return (
    <Router>
      <AuthProvider>
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Private Routes */}
            <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
            <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
            <Route path="/map" element={<PrivateRoute><MapPage /></PrivateRoute>} />
            <Route path="/payments" element={<PrivateRoute><PaymentPage /></PrivateRoute>} /> {/* NEW: Payment Route */}

            {/* Properties */}
            <Route path="/properties" element={<PrivateRoute><PropertiesPage /></PrivateRoute>} />
            <Route path="/properties/:id" element={<PrivateRoute><PropertyDetailsPage /></PrivateRoute>} />
            <Route path="/properties/add" element={<AdminRoute><AddPropertyPage /></AdminRoute>} />
            <Route path="/properties/edit/:id" element={<AdminRoute><EditPropertyPage /></AdminRoute>} />

            {/* Utilities */}
            <Route path="/utilities" element={<PrivateRoute><UtilitiesPage /></PrivateRoute>} />
            <Route path="/utilities/:id" element={<PrivateRoute><UtilityDetailsPage /></PrivateRoute>} />
            <Route path="/utilities/add" element={<AdminRoute><AddUtilityPage /></AdminRoute>} />
            <Route path="/utilities/edit/:id" element={<AdminRoute><EditUtilityPage /></AdminRoute>} />

            {/* Maintenance Requests */}
            <Route path="/maintenance" element={<PrivateRoute><MaintenanceRequestsPage /></PrivateRoute>} />
            <Route path="/maintenance/:id" element={<PrivateRoute><MaintenanceRequestDetailsPage /></PrivateRoute>} />
            <Route path="/maintenance/add" element={<PrivateRoute><AddMaintenanceRequestPage /></PrivateRoute>} />
            <Route path="/maintenance/edit/:id" element={<AdminRoute><EditMaintenanceRequestPage /></AdminRoute>} />

            {/* User Management (Admin only) */}
            <Route path="/users" element={<AdminRoute><UsersPage /></AdminRoute>} />
            <Route path="/users/:id" element={<AdminRoute><UserDetailsPage /></AdminRoute>} />
            <Route path="/users/edit/:id" element={<AdminRoute><EditUserPage /></AdminRoute>} />

            {/* Catch-all for 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </AuthProvider>
    </Router>
  );
}

export default App;



// client/src/pages/Dashboard/DashboardPage.js
import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';

function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
    } else if (user) {
      const fetchDashboardData = async () => {
        setLoading(true);
        try {
          // This endpoint needs to be created on the backend
          // For now, let's just simulate data or fetch properties/utilities if roles allow
          let data = {};
          if (user.role === 'estate_manager') {
            const propertiesRes = await api.get('/properties');
            const usersRes = await api.get('/users');
            const utilitiesRes = await api.get('/api/utilities');
            const maintenanceRes = await api.get('/maintenance');
            data = {
              totalProperties: propertiesRes.data.length,
              totalUsers: usersRes.data.length,
              totalUtilities: utilitiesRes.data.length,
              pendingMaintenance: maintenanceRes.data.filter(req => req.status === 'pending').length,
            };
          } else if (user.role === 'resident') {
            // Fetch resident-specific data if available
            // e.g., properties associated with resident, outstanding bills
            data = {
              message: "Welcome Resident! Check your property details and outstanding bills.",
            };
          } else if (user.role === 'maintenance_staff') {
            data = {
              message: "Welcome Maintenance Staff! View your assigned requests.",
            };
          }
          setDashboardData(data);
        } catch (err) {
          console.error('Failed to fetch dashboard data:', err);
          setError('Failed to load dashboard data.');
        } finally {
          setLoading(false);
        }
      };
      fetchDashboardData();
    }
  }, [user, authLoading, navigate]);

  if (authLoading || loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-background-light">
        <div className="w-16 h-16 border-4 border-primary-DEFAULT border-t-transparent border-solid rounded-full animate-spin"></div>
        <p className="ml-4 text-lg text-text-secondary">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen bg-background-light">
        <p className="text-xl text-red-500">{error}</p>
      </div>
    );
  }

  if (!user) {
    return null; // Should be handled by useEffect redirect
  }

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-background-light p-4 md:p-8">
      <div className="max-w-7xl mx-auto bg-background-paper p-6 rounded-lg shadow-xl">
        <h1 className="text-3xl font-bold text-primary-dark mb-6 text-center">Dashboard - Welcome, {user.firstName}!</h1>

        <p className="text-lg text-text-DEFAULT mb-6 text-center">Your Role: <span className="font-semibold capitalize">{user.role.replace('_', ' ')}</span></p>

        {dashboardData && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {user.role === 'estate_manager' && (
              <>
                <div className="bg-primary-light text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-2">Total Properties</h3>
                  <p className="text-3xl font-bold">{dashboardData.totalProperties}</p>
                </div>
                <div className="bg-accent-light text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-2">Registered Users</h3>
                  <p className="text-3xl font-bold">{dashboardData.totalUsers}</p>
                </div>
                <div className="bg-blue-400 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-2">Utility Points</h3>
                  <p className="text-3xl font-bold">{dashboardData.totalUtilities}</p>
                </div>
                <div className="bg-orange-400 text-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-2">Pending Maintenance</h3>
                  <p className="text-3xl font-bold">{dashboardData.pendingMaintenance}</p>
                </div>
              </>
            )}
            {(user.role === 'resident' || user.role === 'maintenance_staff') && (
              <div className="md:col-span-3 bg-blue-100 text-blue-800 p-6 rounded-lg shadow-md text-center">
                <p className="text-lg">{dashboardData.message}</p>
              </div>
            )}
          </div>
        )}

        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-primary-DEFAULT mb-4 text-center">Quick Actions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Link to="/profile" className="block p-4 bg-secondary-DEFAULT text-white rounded-lg shadow-md hover:bg-secondary-dark transition-colors duration-300 text-center font-medium">
              View Profile
            </Link>
            <Link to="/map" className="block p-4 bg-primary-DEFAULT text-white rounded-lg shadow-md hover:bg-primary-dark transition-colors duration-300 text-center font-medium">
              View Interactive Map
            </Link>
            <Link to="/maintenance/add" className="block p-4 bg-accent text-white rounded-lg shadow-md hover:bg-emerald-600 transition-colors duration-300 text-center font-medium">
              Submit Maintenance Request
            </Link>
            <Link to="/payments" className="block p-4 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition-colors duration-300 text-center font-medium">
              Make a Payment {/* NEW LINK */}
            </Link>
            {user.role === 'estate_manager' && (
              <>
                <Link to="/properties/add" className="block p-4 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition-colors duration-300 text-center font-medium">
                  Add New Property
                </Link>
                <Link to="/utilities/add" className="block p-4 bg-purple-500 text-white rounded-lg shadow-md hover:bg-purple-600 transition-colors duration-300 text-center font-medium">
                  Add New Utility
                </Link>
                <Link to="/users" className="block p-4 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition-colors duration-300 text-center font-medium">
                  Manage Users
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;


# In server directory
npm install axios

# In client directory
npm install react-paystack react-router-dom



# server/.env

# ... (other existing environment variables)

# Paystack API Keys
PAYSTACK_SECRET_KEY=sk_test_********************
PAYSTACK_PUBLIC_KEY=pk_test_********************

# Paystack Webhook Secret (IMPORTANT: Replace with your actual secret)
PAYSTACK_WEBHOOK_SECRET=your_paystack_webhook_secret_here_e.g._sk_test_w3bh00k_s3cr3t



// server/server.js
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const propertyRoutes = require('./routes/propertyRoutes');
const utilityRoutes = require('./routes/utilityRoutes');
const maintenanceRoutes = require('./routes/maintenanceRoutes');
const tenantRoutes = require('./routes/tenantRoutes');
const authRoutes = require('./routes/authRoutes');
const mapRoutes = require('./routes/mapRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const cors = require('cors');
const { errorHandler } = require('./middleware/errorMiddleware');
const http = require('http');
const { Server } = require('socket.io');

dotenv.config(); // Load environment variables

connectDB(); // Connect to MongoDB

const app = express();
const server = http.createServer(app);

// Initialize Socket.IO
const io = new Server(server, {
  cors: {
    origin: process.env.NODE_ENV === 'production' ? process.env.CLIENT_URL : ['http://localhost:3000'],
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Global Socket.IO instance (if needed for real-time updates)
app.set('socketio', io);

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);
  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Configure CORS
app.use(cors({
  origin: process.env.NODE_ENV === 'production' ? process.env.CLIENT_URL : ['http://localhost:3000'],
  credentials: true,
}));

// Conditional body parser:
// Use express.raw() ONLY for the webhook route to get the raw body for signature verification.
// Use express.json() for all other routes.
app.use((req, res, next) => {
  if (req.originalUrl === '/api/payments/webhook') {
    express.raw({ type: 'application/json' })(req, res, next);
  } else {
    express.json()(req, res, next); // Normal JSON parsing for other routes
  }
});

// Define Routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/utilities', utilityRoutes);
app.use('/api/maintenance', maintenanceRoutes);
app.use('/api/tenants', tenantRoutes);
app.use('/api/map', mapRoutes);
app.use('/api/payments', paymentRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Error handling middleware (should be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});



// server/middleware/paystackWebhookMiddleware.js
const crypto = require('crypto');

exports.verifyPaystackWebhook = (req, res, next) => {
  const secret = process.env.PAYSTACK_WEBHOOK_SECRET;
  const signature = req.headers['x-paystack-signature'];

  // 1. Check if signature header exists
  if (!signature) {
    console.warn('Paystack Webhook: No x-paystack-signature header found.');
    return res.status(400).send('No signature header');
  }

  // 2. Compute the hash from the raw body
  // req.body is a Buffer because we used express.raw()
  const hash = crypto.createHmac('sha512', secret)
                     .update(req.body) // Use the raw body (Buffer) here
                     .digest('hex');

  // 3. Compare the computed hash with the signature from the header
  if (hash === signature) {
    // If signature matches, the webhook is legitimate.
    // Now, parse the raw body (Buffer) to JSON for the controller to use.
    try {
      req.body = JSON.parse(req.body.toString());
      next(); // Proceed to the webhook controller
    } catch (e) {
      console.error('Paystack Webhook: Error parsing raw body to JSON:', e);
      return res.status(400).send('Invalid JSON body');
    }
  } else {
    // Signature mismatch means the request is not from Paystack or is tampered with.
    console.warn('Paystack Webhook: Invalid signature. Request from unauthorized source.');
    return res.status(400).send('Invalid signature');
  }
};


// server/controllers/paymentController.js
const axios = require('axios');
const Payment = require('../models/Payment');
// const Property = require('../models/Property'); // Uncomment if you need to update Property or Utility
// const Utility = require('../models/Utility'); // Uncomment if you need to update Property or Utility

const PAYSTACK_BASE_URL = 'https://api.paystack.co';

// @desc    Initialize a new payment with Paystack
// @route   POST /api/payments/initialize
// @access  Private
exports.initializePayment = async (req, res, next) => {
  const { amount, email, description, propertyId, utilityId } = req.body;

  if (!amount || !email || !description) {
    return res.status(400).json({ message: 'Amount, email, and description are required.' });
  }

  const amountInKobo = Math.round(parseFloat(amount) * 100);

  try {
    const paystackResponse = await axios.post(
      `${PAYSTACK_BASE_URL}/transaction/initialize`,
      {
        email,
        amount: amountInKobo,
        metadata: { // Crucial for passing context to webhooks
          userId: req.user.id,
          description,
          propertyId,
          utilityId,
          // Add any other data you might need in your webhook, e.g., billId
        },
        // IMPORTANT: Set a callback URL that redirects to your frontend payment status page
        callback_url: process.env.NODE_ENV === 'production'
                      ? `${process.env.CLIENT_URL}/payments/status?reference=${paystackResponse.data.data.reference}`
                      : `http://localhost:3000/payments/status?reference=${paystackResponse.data.data.reference}`,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (paystackResponse.data.status) {
      // Create a pending payment record immediately
      const newPayment = await Payment.create({
        user: req.user.id,
        amount: parseFloat(amount),
        paymentGatewayRef: paystackResponse.data.data.reference,
        status: 'pending', // Initial status is pending
        description,
        property: propertyId || undefined,
        utility: utilityId || undefined,
        gatewayResponse: { initialized: paystackResponse.data.data }, // Store initial response
      });

      return res.status(200).json({
        message: 'Payment initialization successful',
        data: paystackResponse.data.data, // Contains authorization_url
      });
    } else {
      return res.status(400).json({ message: paystackResponse.data.message || 'Payment initialization failed.' });
    }
  } catch (error) {
    console.error('Paystack Initialization Error:', error.response?.data || error.message);
    next(error);
  }
};

// @desc    Verify a Paystack payment by reference (for immediate client feedback)
// @route   GET /api/payments/verify/:reference
// @access  Private
exports.verifyPayment = async (req, res, next) => {
  const { reference } = req.params;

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

    let payment = await Payment.findOne({ paymentGatewayRef: reference });

    // IMPORTANT: This client-side verification is primarily for immediate user feedback.
    // The webhook is the definitive source of truth.
    // Ensure idempotency: do not re-process if already successful.
    if (payment) {
      if (payment.status === 'success') {
          return res.status(200).json({
              message: 'Payment already marked as successful (via webhook or previous verification).',
              data: payment,
              paystackData: paystackData
          });
      }

      if (paystackData.status === 'success') {
        // Double-check amount for security (against tampering)
        if (paystackData.amount / 100 !== payment.amount) {
            payment.status = 'failed';
            payment.gatewayResponse.verified = paystackData;
            await payment.save();
            console.warn(`Verification: Amount mismatch for ref ${reference}. Expected ${payment.amount}, got ${paystackData.amount / 100}.`);
            return res.status(400).json({
                message: 'Amount mismatch detected during verification. Payment marked as failed.',
                data: payment,
                paystackData: paystackData
            });
        }
        payment.status = 'success';
        payment.paymentDate = new Date(paystackData.paid_at);
        // Add business logic here if you want *immediate* update for user,
        // but ensure it's idempotent with the webhook logic.
        // For example, if marking a bill paid, check if it's already paid.
      } else {
        payment.status = paystackData.status || 'failed'; // Use Paystack's status or default to failed
      }
      payment.gatewayResponse.verified = paystackData; // Store full verified response
      await payment.save();

      return res.status(200).json({
        message: `Payment status: ${payment.status}`,
        data: payment,
        paystackData: paystackData,
      });
    } else {
        // Scenario: Payment was successful on Paystack, but no record exists in your DB.
        // This can happen if the initial /initialize call failed after Paystack returned a ref,
        // or if DB insert failed.
        // If enough metadata is available from Paystack, you could create a new record.
        console.warn(`Verification: Payment reference ${reference} not found in DB.`);
        return res.status(404).json({ message: 'Payment record not found in our database.', paystackData: paystackData });
    }
  } catch (error) {
    console.error('Paystack Verification Error:', error.response?.data || error.message);
    next(error);
  }
};


// @desc    Handle Paystack webhooks (main processing logic)
// @route   POST /api/payments/webhook
// @access  Public (verified by middleware)
exports.handleWebhook = async (req, res) => {
  const event = req.body; // `req.body` is now parsed JSON due to `verifyPaystackWebhook` middleware
  const transactionData = event.data; // Contains actual transaction details

  console.log('Received Paystack Webhook Event:', event.event);
  // console.log('Webhook Data:', JSON.stringify(transactionData, null, 2)); // For detailed logging during dev

  try {
    switch (event.event) {
      case 'charge.success':
        const reference = transactionData.reference;

        let payment = await Payment.findOne({ paymentGatewayRef: reference });

        if (!payment) {
          // IMPORTANT EDGE CASE: If a charge.success webhook arrives but you don't have
          // a matching payment record in your DB (e.g., initialization failed, or race condition).
          // Try to create one if sufficient metadata exists.
          console.warn(`Webhook: No existing payment record for reference ${reference}. Attempting to create new record.`);
          const userId = transactionData.metadata?.userId;
          const description = transactionData.metadata?.description || `Payment via webhook for ref: ${reference}`;
          const amount = transactionData.amount / 100; // Convert kobo to Naira

          if (userId && amount) {
              payment = await Payment.create({
                  user: userId,
                  amount: amount,
                  paymentGatewayRef: reference,
                  status: 'success', // Directly set to success as webhook confirms it
                  description: description,
                  paymentDate: new Date(transactionData.paid_at),
                  gatewayResponse: { webhook: transactionData }, // Store full webhook data
                  property: transactionData.metadata?.propertyId || undefined,
                  utility: transactionData.metadata?.utilityId || undefined,
              });
              console.log(`Webhook: New payment record created for ${reference}.`);
          } else {
              console.error(`Webhook: Insufficient metadata to create a new payment record for ${reference}.`);
              // Log this for manual review/investigation
              return res.status(200).send('OK - insufficient data for new record.'); // Still send OK to avoid retries
          }
        }

        // Idempotency Check: If payment is already successful, do nothing.
        if (payment.status === 'success') {
            console.log(`Webhook: Payment ${reference} already processed as successful.`);
            return res.status(200).send('OK - Already processed');
        }

        // Amount Verification: Double-check that the amount matches your expectation.
        if (transactionData.amount / 100 !== payment.amount) {
            console.error(`Webhook: Amount mismatch for reference ${reference}. Expected ${payment.amount}, got ${transactionData.amount / 100}.`);
            payment.status = 'failed'; // Mark as failed due to mismatch
            payment.gatewayResponse.webhook = transactionData;
            await payment.save();
            return res.status(200).send('OK - Amount mismatch detected');
        }

        // Update the payment record to successful
        payment.status = 'success';
        payment.paymentDate = new Date(transactionData.paid_at);
        payment.gatewayResponse.webhook = transactionData; // Store webhook data
        await payment.save();
        console.log(`Webhook: Payment ${reference} successfully updated to 'success'.`);

        // =========================================================================
        // **** CRITICAL: Implement Your Core Business Logic Here ****
        // This is where you finalize the payment in your system.
        // Examples:
        // - Mark the associated bill/invoice as paid.
        // - Update the tenant's outstanding balance.
        // - Send a payment confirmation email/notification to the user.
        // - Update property/utility payment statuses.
        // Make sure these operations are also idempotent.
        // =========================================================================

        // Example: Marking a utility bill as paid (pseudo-code, adapt to your schema)
        // if (payment.utility) {
        //     const utilityBill = await UtilityBill.findById(payment.utility); // Assuming UtilityBill model
        //     if (utilityBill && !utilityBill.isPaid) {
        //         utilityBill.isPaid = true;
        //         utilityBill.paymentDate = payment.paymentDate;
        //         await utilityBill.save();
        //         console.log(`Utility bill ${payment.utility} marked as paid.`);
        //     }
        // }
        // Example: Sending a Socket.IO notification
        // const io = req.app.get('socketio');
        // io.emit('payment_success', { userId: payment.user, reference: payment.paymentGatewayRef });

        break;

      case 'charge.failed':
        // Handle failed payments (optional, as client-side verification usually catches this)
        const failedRef = transactionData.reference;
        let failedPayment = await Payment.findOne({ paymentGatewayRef: failedRef });
        if (failedPayment && failedPayment.status !== 'success') { // Only update if not already successful
          failedPayment.status = 'failed';
          failedPayment.gatewayResponse.webhook = transactionData;
          await failedPayment.save();
          console.log(`Webhook: Payment ${failedRef} marked as failed.`);
        }
        break;

      case 'transfer.success':
        // Handle transfer success (e.g., for payouts, if your app supports them)
        console.log('Transfer successful:', event.data.reference);
        break;

      case 'transfer.failed':
        // Handle failed transfers
        console.log('Transfer failed:', event.data.reference);
        break;

      // Add other Paystack webhook events you might want to handle:
      // 'invoice.create', 'invoice.update', 'customer.create', etc.
      default:
        console.log(`Unhandled Paystack event: ${event.event}`);
    }

    // Always send a 200 OK response to Paystack to acknowledge receipt.
    // This prevents Paystack from retrying the webhook.
    res.status(200).send('OK');
  } catch (error) {
    console.error('Error processing Paystack webhook:', error);
    // Log the error for investigation. Still send 200 OK to prevent retries,
    // as you've logged the issue and can manually address it.
    res.status(200).send('Error processing webhook. Check server logs.');
  }
};

// @desc    Get all payments (for estate manager)
// @route   GET /api/payments
// @access  Private (estate_manager)
exports.getPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find()
      .populate('user', 'firstName lastName email')
      .populate('property', 'address unitNumber')
      .populate('utility', 'name type');

    res.status(200).json(payments);
  } catch (error) {
    next(error);
  }
};


// client/src/pages/Payment/PaymentStatusPage.js
import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import api from '../../services/api'; // Your Axios instance
import { useAuth } from '../../context/AuthContext';
import { FaCheckCircle, FaTimesCircle, FaSyncAlt } from 'react-icons/fa'; // For status icons

function PaymentStatusPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();

  const [statusMessage, setStatusMessage] = useState('Verifying payment...');
  const [isSuccess, setIsSuccess] = useState(null); // null: pending, true: success, false: failed
  const [loading, setLoading] = useState(true);
  const [paystackRef, setPaystackRef] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (authLoading) return; // Wait for user authentication status to load

    if (!user) {
      // If not logged in, redirect to login page with a message
      navigate('/login?redirect=/payments/status', { state: { message: 'Please log in to view payment status.' } });
      return;
    }

    const query = new URLSearchParams(location.search);
    const reference = query.get('reference');
    setPaystackRef(reference);

    if (reference) {
      const verifyPayment = async () => {
        try {
          const res = await api.get(`/api/payments/verify/${reference}`);
          if (res.data.data && res.data.data.status === 'success') {
            setStatusMessage('Payment successfully verified!');
            setIsSuccess(true);
          } else {
            setStatusMessage(`Payment failed or could not be verified: ${res.data.message || 'Unknown error'}.`);
            setIsSuccess(false);
            setErrorMessage(res.data.message || 'Please check your payment history or contact support.');
          }
        } catch (error) {
          console.error('Error verifying payment:', error.response?.data || error.message);
          setStatusMessage(`Failed to verify payment: ${error.response?.data?.message || error.message}.`);
          setIsSuccess(false);
          setErrorMessage(error.response?.data?.message || 'A network error occurred. Please check your payment history or contact support.');
        } finally {
          setLoading(false);
        }
      };
      verifyPayment();
    } else {
      setStatusMessage('No payment reference found in the URL. This page should be accessed after a payment attempt.');
      setIsSuccess(false);
      setLoading(false);
      setErrorMessage('Invalid access to payment status page.');
    }
  }, [location.search, user, authLoading, navigate]);

  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-8rem)] py-8 px-4 bg-background-light">
      <div className="max-w-md w-full bg-background-paper p-8 rounded-lg shadow-xl text-center">
        <h2 className="text-3xl font-bold text-primary-dark mb-6">Payment Status</h2>

        {loading ? (
          <div className="flex flex-col items-center">
            <FaSyncAlt className="w-12 h-12 text-primary-DEFAULT animate-spin mb-4" />
            <p className="text-lg text-text-secondary">{statusMessage}</p>
          </div>
        ) : (
          <div>
            {isSuccess === true && (
              <FaCheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            )}
            {isSuccess === false && (
              <FaTimesCircle className="w-16 h-16 text-red-600 mx-auto mb-4" />
            )}
            <p className={`text-xl font-semibold mb-4 ${isSuccess ? 'text-green-600' : 'text-red-600'}`}>
              {statusMessage}
            </p>
            {paystackRef && (
              <p className="text-sm text-text-secondary mb-4">
                Transaction Reference: <span className="font-mono font-bold">{paystackRef}</span>
              </p>
            )}
            {errorMessage && !isSuccess && (
              <p className="text-red-500 text-sm mb-4">{errorMessage}</p>
            )}
            <div className="mt-6 flex flex-col space-y-3">
              <Link
                to="/dashboard"
                className="py-2 px-4 bg-primary-DEFAULT text-white rounded-md hover:bg-primary-dark transition duration-300"
              >
                Go to Dashboard
              </Link>
              {!isSuccess && (
                <Link
                  to="/payments"
                  className="py-2 px-4 bg-secondary-DEFAULT text-white rounded-md hover:bg-secondary-dark transition duration-300"
                >
                  Try Another Payment
                </Link>
              )}
               <Link
                to="/profile" // Or to a 'my payments' history page
                className="py-2 px-4 text-primary-dark border border-primary-DEFAULT rounded-md hover:bg-primary-light transition duration-300"
              >
                View My Payments
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PaymentStatusPage;



// client/src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/common/PrivateRoute';
import AdminRoute from './components/common/AdminRoute';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage/HomePage';
import LoginPage from './pages/Auth/LoginPage';
import RegisterPage from './pages/Auth/RegisterPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import ProfilePage from './pages/Profile/ProfilePage';
import PropertiesPage from './pages/Properties/PropertiesPage';
import PropertyDetailsPage from './pages/Properties/PropertyDetailsPage';
import AddPropertyPage from './pages/Properties/AddPropertyPage';
import EditPropertyPage from './pages/Properties/EditPropertyPage';
import UsersPage from './pages/Users/UsersPage';
import UserDetailsPage from './pages/Users/UserDetailsPage';
import EditUserPage from './pages/Users/EditUserPage';
import UtilitiesPage from './pages/Utilities/UtilitiesPage';
import UtilityDetailsPage from './pages/Utilities/UtilityDetailsPage';
import AddUtilityPage from './pages/Utilities/AddUtilityPage';
import EditUtilityPage from './pages/Utilities/EditUtilityPage';
import MaintenanceRequestsPage from './pages/Maintenance/MaintenanceRequestsPage';
import MaintenanceRequestDetailsPage from './pages/Maintenance/MaintenanceRequestDetailsPage';
import AddMaintenanceRequestPage from './pages/Maintenance/AddMaintenanceRequestPage';
import EditMaintenanceRequestPage from './pages/Maintenance/EditMaintenanceRequestPage';
import MapPage from './pages/Map/MapPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import PaymentPage from './pages/Payment/PaymentPage';
import PaymentStatusPage from './pages/Payment/PaymentStatusPage'; // NEW: Import PaymentStatusPage

function App() {
  return (
    <Router>
      <AuthProvider>
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Private Routes */}
            <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
            <Route path="/profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
            <Route path="/map" element={<PrivateRoute><MapPage /></PrivateRoute>} />
            <Route path="/payments" element={<PrivateRoute><PaymentPage /></PrivateRoute>} />
            {/* This route handles the redirect from Paystack after payment */}
            <Route path="/payments/status" element={<PrivateRoute><PaymentStatusPage /></PrivateRoute>} />

            {/* Properties */}
            <Route path="/properties" element={<PrivateRoute><PropertiesPage /></PrivateRoute>} />
            <Route path="/properties/:id" element={<PrivateRoute><PropertyDetailsPage /></PrivateRoute>} />
            <Route path="/properties/add" element={<AdminRoute><AddPropertyPage /></AdminRoute>} />
            <Route path="/properties/edit/:id" element={<AdminRoute><EditPropertyPage /></AdminRoute>} />

            {/* Utilities */}
            <Route path="/utilities" element={<PrivateRoute><UtilitiesPage /></PrivateRoute>} />
            <Route path="/utilities/:id" element={<PrivateRoute><UtilityDetailsPage /></PrivateRoute>} />
            <Route path="/utilities/add" element={<AdminRoute><AddUtilityPage /></AdminRoute>} />
            <Route path="/utilities/edit/:id" element={<AdminRoute><EditUtilityPage /></AdminRoute>} />

            {/* Maintenance Requests */}
            <Route path="/maintenance" element={<PrivateRoute><MaintenanceRequestsPage /></PrivateRoute>} />
            <Route path="/maintenance/:id" element={<PrivateRoute><MaintenanceRequestDetailsPage /></PrivateRoute>} />
            <Route path="/maintenance/add" element={<PrivateRoute><AddMaintenanceRequestPage /></PrivateRoute>} />
            <Route path="/maintenance/edit/:id" element={<AdminRoute><EditMaintenanceRequestPage /></AdminRoute>} />

            {/* User Management (Admin only) */}
            <Route path="/users" element={<AdminRoute><UsersPage /></AdminRoute>} />
            <Route path="/users/:id" element={<AdminRoute><UserDetailsPage /></AdminRoute>} />
            <Route path="/users/edit/:id" element={<AdminRoute><EditUserPage /></AdminRoute>} />

            {/* Catch-all for 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </AuthProvider>
    </Router>
  );
}

export default App;


