// Employee
// Shows employee tables

import React from "react";
import { Tabs } from "flowbite-react";
import QueryTable from "../components/Tables";

export default function Employee() {
  const SQL = {
    Bank: "SELECT * FROM Bank",
    Branch: "SELECT * FROM Branch",
    Department: "SELECT * FROM Department",
    Employee: "SELECT * FROM Employee"
  };

  return (
    <div className="p-6">
      <h1 className="text-4xl text-center font-bold mb-8 text-white">
        Employee Database
      </h1>
      <Tabs className="w-full text-green-700">
        {Object.entries(SQL).map(([tableName, query]) => (
          <Tabs.Item title={tableName} key={tableName}>
            <div className="border rounded-lg shadow p-4 bg-white">
              <h2 className="text-2xl font-bold mb-4 text-green-700">
                {tableName} Table
              </h2>
              <QueryTable title={`${tableName} Table`} query={query} />
            </div>
          </Tabs.Item>
        ))}
      </Tabs>
    </div>
  );
}
