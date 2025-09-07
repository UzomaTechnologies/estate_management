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