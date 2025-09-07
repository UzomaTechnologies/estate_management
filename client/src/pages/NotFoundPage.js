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