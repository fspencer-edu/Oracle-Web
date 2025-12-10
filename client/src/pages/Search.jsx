
// Search
// Search page which return data from sql query
// Create and drop tables

import React, { useState } from "react";
import { Button, TextInput } from "flowbite-react";
import QueryTable from "../components/Tables";
import { TrashIcon, TableCellsIcon } from "@heroicons/react/24/solid";

export default function Search() {
  const [userQuery, setUserQuery] = useState("");
  const [finalQuery, setFinalQuery] = useState("");

  // Modal for CREATE TABLE
  const [showModal, setShowModal] = useState(false);
  const [modalText, setModalText] = useState("");
  const [message, setMessage] = useState("");

  function getTableName(sql) {
    const match = sql.replace(/\s+/g, " ").match(/from\s+(\w+)/i);
    return match ? match[1] : null;
  }

  function handleSearch() {
    setFinalQuery(userQuery);
    setMessage("");
  }

  const tableName = getTableName(finalQuery);

  async function handleCreateTable() {
    if (!modalText.trim()) {
      setMessage("SQL cannot be empty.");
      return;
    }

    const res = await fetch("/api/createTable", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sql: modalText }),
    });

    const result = await res.json();

    if (result.error) {
      setMessage(result.error);
    } else {
      setMessage("Table created successfully");
      setShowModal(false);
      setModalText("");

      if (finalQuery) setFinalQuery(finalQuery);
    }
  }

  async function handleDropTable() {
    if (!tableName) {
      setMessage("No table name detected in SQL query.");
      return;
    }

    const res = await fetch("/api/dropTable", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ table: tableName }),
    });

    const result = await res.json();

    if (result.error) {
      setMessage(result.error);
    } else {
      setMessage(`Table ${tableName} dropped`);
      setFinalQuery("");
    }
  }

  return (
    <div className="p-6 w-full text-green-800">

      <h1 className="text-4xl text-center font-bold mb-4 text-white">
        SQL Search
      </h1>
      <div className="w-full flex items-center gap-2 mb-3 px-2">
        <button
          className="flex items-center gap-1 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded"
          onClick={() => setShowModal(true)}
        >
          <TableCellsIcon className="h-4 w-4" />
          Create Table
        </button>
        <button
          onClick={handleDropTable}
          className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
        >
          <TrashIcon className="h-4 w-4" />
          Delete Table
        </button>
      </div>

      {message && (
        <div className="mb-3 px-3 py-2 rounded bg-white shadow text-sm font-semibold">
          {message}
        </div>
      )}

      <div className="flex gap-3 mb-5 w-full">
        <TextInput
          placeholder="Enter SQL query..."
          value={userQuery}
          onChange={(e) => setUserQuery(e.target.value)}
          className="w-full"
        />

        <Button color="green" onClick={handleSearch}>
          Search
        </Button>
      </div>

      {finalQuery && (
        <div className="border rounded-lg shadow p-4 bg-white mt-4">
          <h2 className="text-xl font-bold mb-3 text-green-700">Query Results</h2>
          <QueryTable query={finalQuery} />
        </div>
      )}

      {/* CREATE TABLE MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-[90%] max-w-2xl">
            <h2 className="text-2xl font-bold mb-4 text-green-700">
              Create Table
            </h2>

            <textarea
              rows={10}
              placeholder="Enter CREATE TABLE SQL..."
              value={modalText}
              onChange={(e) => setModalText(e.target.value)}
              className="
                w-full p-3 border border-gray-300 rounded bg-white text-sm
                focus:outline-none focus:ring-2 focus:ring-green-500
              "
            />

            <div className="flex justify-end gap-2 mt-4">
              <Button color="gray" onClick={() => setShowModal(false)}>
                Cancel
              </Button>

              <Button color="green" onClick={handleCreateTable}>
                Create
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
