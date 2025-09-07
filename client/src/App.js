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