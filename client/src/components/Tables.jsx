// Tables
// Create a table from the sql query data
// Form to add a table value
// Model for table value delete and update operations

import React, { useEffect, useState } from "react";
import { Button, TextInput, Label } from "flowbite-react";

export default function Tables({ query }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [selectedRow, setSelectedRow] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const [editForm, setEditForm] = useState({});
  const [isEdited, setIsEdited] = useState(false);

  // Get specific query from the clicked table
  const tableName = query
    .replace(/\s+/g, " ")
    .match(/from\s+(\w+)/i)?.[1] || null;

  async function fetchData() {
    setLoading(true);
    setError(null);

    // Api call: query
    try {
      const response = await fetch("/api/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      const result = await response.json();
      if (response.ok) {
        setData(result.result);
      } else {
        setError(result.error || "Unknown error");
      }
    } catch (err) {
      setError(err.message || "Fetch failed");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, [query]);

  // Loading
  if (loading) return <p>Loading query...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;
  if (!data.length) return <p>No results found.</p>;

  // Table header form the sql data key
  const headers = Object.keys(data[0]);

  function handleRowClick(row) {
    setSelectedRow(row);
    setEditForm(row);
    setIsEdited(false);
    setIsPopupOpen(true);
  }

  function handleInputChange(field, value) {
    setEditForm({ ...editForm, [field]: value });
    setIsEdited(true);
  }

  // Api call: detele
  async function handleDelete() {
    const response = await fetch("/api/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table: tableName,
        row: selectedRow,
      }),
    });

    const result = await response.json();

    if (response.ok) {
      setIsPopupOpen(false);
      fetchData();
    } else {
      alert("Delete failed: " + result.error);
    }
  }

  // Api call: update
  async function handleUpdate() {
    const response = await fetch("/api/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        table: tableName,
        original: selectedRow,
        updated: editForm,
      }),
    });

    const result = await response.json();

    if (response.ok) {
      setIsPopupOpen(false);
      fetchData();
    } else {
      alert("Update failed: " + result.error);
    }
  }

    // Api call: insert
    async function handleInsert() {
  const response = await fetch("/api/insert", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      table: tableName,
      data: editForm,
    }),
  });

  const result = await response.json();

  if (response.ok) {
    fetchData();
  } else {
    alert("Insert failed: " + result.error);
  }
}

  return (
    // Table GUI, get specific row when clicked, add hover to change row bg colour
    <>
      <div className="w-full flex justify-center">
        <div className="w-full max-w-4xl bg-white shadow rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse text-[11px]">
              <thead>
                <tr className="bg-green-900 text-white">
                  {headers.map((header) => (
                    <th
                      key={header}
                      className="border px-1 py-2 text-left text-[10px] font-semibold uppercase"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {data.map((row, i) => (
                  <tr
                    key={i}
                    onClick={() => handleRowClick(row)}
                    className={`
                      cursor-pointer
                      ${i % 2 === 0 ? "bg-white" : "bg-gray-100"}
                      hover:bg-green-100 transition
                    `}
                  >
                    {headers.map((header) => (
                      <td
                        key={header}
                        className="border px-1 py-2 text-[10px] text-gray-800"
                      >
                        {row[header]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

 {/* Insert Table Record */}
  <div className="max-w-lg mx-auto mt-4 p-4 rounded-md shadow border border-green-700">
    <h3 className="text-md text-green-900 font-light mb-3 text-center">
      Insert New {tableName} Value
    </h3>
    <div className="space-y-2">
      {headers.map((field) => (
        <div
          key={field}
          className="grid grid-cols-2 items-center pb-1"
        >
          <label className="text-xs font-semibold">
            {field}
          </label>
          <input
            className="
              bg-white border border-gray-300 rounded px-2 py-1 
              text-xs font-bold w-full focus:outline-none focus:ring-1 focus:ring-green-500
            "
            value={editForm[field] ?? ""}
            onChange={(e) => {
              setEditForm({ ...editForm, [field]: e.target.value });
              setIsEdited(true);
            }}
          />
        </div>
      ))}
    </div>
    <div className="flex justify-end mt-3">
      <button
        onClick={handleInsert}
        disabled={!isEdited}
        className={`
          px-3 py-1 text-xs rounded-md text-white font-semibold 
          ${isEdited ? "bg-green-600 hover:bg-green-700" : "bg-gray-400 cursor-not-allowed"}
        `}
      >
        Insert
      </button>
    </div>

    {/* Model Pop up for table value update and delete operations */}
  </div>
      {isPopupOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setIsPopupOpen(false)}
        >
          <div
            className="bg-white p-6 rounded-lg shadow-xl w-[90%] max-w-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold mb-4 text-green-700">
              Edit Row — {tableName}
            </h2>
            <div className="space-y-4">
              {headers.map((field) => (
                <div key={field}>
                  <Label value={field} className="mb-2" />
                  <TextInput
                    value={editForm[field]}
                    onChange={(e) =>
                      handleInputChange(field, e.target.value)
                    }
                  />
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-between items-center">
              <Button color="red" onClick={handleDelete}>
                Delete
              </Button>

              <div className="flex gap-2">
                <Button color="gray" onClick={() => setIsPopupOpen(false)}>
                  Close
                </Button>

                <Button color="yellow" onClick={handleUpdate}>
                  Update
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
