import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

// `requiredRoles` is an optional array of roles (e.g., ['admin', 'estate_manager'])
// If not provided, it means any authenticated user can access.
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
    // Not authenticated, redirect to login page
    return <Navigate to="/login" replace />;
  }

  if (requiredRoles && !requiredRoles.includes(user.role)) {
    // Authenticated but not authorized for this specific route/role
    // Redirect to dashboard or an unauthorized page
    console.warn(`Access Denied: User role "${user.role}" not in required roles [${requiredRoles.join(', ')}]`);
    return <Navigate to="/dashboard" replace />; // Or a specific /unauthorized page
  }

  // Authenticated and authorized, render the child routes
  return <Outlet />;
}

export default ProtectedRoute;