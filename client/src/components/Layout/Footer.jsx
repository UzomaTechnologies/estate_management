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