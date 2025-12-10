// Footer
// Create a footer for the bottom of the web application

import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 text-gray-600 border-t border-gray-300 py-4 px-6 text-sm text-center">
      <p>&copy; {new Date().getFullYear()} Oracle Database by Fiona. All rights reserved.</p>
    </footer>
  );
}
