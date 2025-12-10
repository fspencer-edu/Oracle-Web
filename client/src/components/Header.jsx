// Header
// Header for application which includes links to home menu, and different views (all, customer, employee), and a search page

import React from 'react';

export default function Header() {
  return (
    <header className="w-full bg-white shadow-lg px-8 py-5 flex items-center justify-between">
      <a
        href="/"
        className="text-2xl font-extrabold text-gray-900 tracking-tight hover:text-green-900 transition"
      >
        Bank Database
      </a>

      <nav className="flex items-center space-x-8">
          <a
          href="/all"
          className="text-gray-700 font-medium hover:text-green-600 hover:underline underline-offset-4 transition-all"
        >
          All
        </a>
        <a
          href="/customer"
          className="text-gray-700 font-medium hover:text-green-600 hover:underline underline-offset-4 transition-all"
        >
          Customer
        </a>

        <a
          href="/employee"
          className="text-gray-700 font-medium hover:text-green-600 hover:underline underline-offset-4 transition-all"
        >
          Employee
        </a>
        <a
          href="/search"
          className="text-gray-700 font-extrabold hover:text-green-600 hover:underline underline-offset-4 transition-all"
        >
          Search
        </a>
      </nav>
    </header>
  );
}
