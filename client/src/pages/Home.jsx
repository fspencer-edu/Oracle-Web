// Home
// Home page which directs to each database view, and description of application

import React from 'react';

export default function Home() {
  const mainLinks = [
    { label: "All", href: "/all" },
    { label: "Customer", href: "/customer" },
    { label: "Employee", href: "/employee" },
  ];

const descriptionItems = [
  "Navigate through views such as All, Employees, and Customers to browse structured data",
  "Click any table row to view details, update values, or delete the record using a popup editor",
  "Insert new records directly using the input form displayed below each table",
  "Use search tools to locate specific customers, employees, accounts, or any database records",
  "Use Search page to run custom SQL queries and show data",
  "Create new tables with custom SQL",
  "Drop existing tables (with cascade constraints) from the Search interface",
  "CRUD operations: read, insert, update, and delete records across all tables"
];

  return (
    <div className="w-full min-h-scree flex flex-col items-center py-10">
      <h1 className="text-4xl font-extrabold text-white mb-8 tracking-tight">
        Bank Database Menu
      </h1>
      <h1 className="text-2xl font-extrabold text-green-500 mb-8 tracking-tight">
        Select a View:
      </h1>
      {/* Clickable links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full max-w-3xl mb-10">
        {mainLinks.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="
              bg-green shadow-md hover:shadow-xl transition-all 
              rounded-xl p-6 text-center font-semibold text-white 
              hover:text-emerald-600 text-lg border border-emerald-200 
              hover:border-emerald-400 hover:bg-white
            "
          >
            {item.label}
          </a>
        ))}
      </div>
      {/* Description List */}
      <div className="w-full max-w-3xl bg-white shadow-md rounded-xl p-8 border border-emerald-200">
        <h2 className="text-xl font-bold text-emerald-800 mb-4 text-center">Available Actions</h2>
        
        <ul className="list-disc list-inside space-y-2 text-emerald-700 text-md">
          {descriptionItems.map((desc, index) => (
            <li key={index}>{desc}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
