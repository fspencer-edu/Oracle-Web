# Oracle-Web Assignment

## Overview
Oracle-Web is a full-stack web application that provides a browser-based interface for interacting with an Oracle database.  
It allows users to view, query, insert, update, and delete records across multiple tables.

The project is split into two main parts:
- A **React client**, which manages UI, table views, SQL query input, and user interaction
- A **Node.js server**, which handles API requests, executes SQL queries, and communicates with the Oracle database

This tool is suitable for database browsing, testing, debugging, and educational use.

---

## How to Run the Project

1. Install dependencies in both `client` and `server` folders with `install -i`:

2. From the project root, run: `npm run dev`

## Client (Frontend)

### Description

The client is a React application using:

- **Vite** for development
- **Tailwind CSS** for styling
- **Flowbite React** for prebuilt UI components

It renders database tables, provides tab navigation, accepts SQL queries, and allows direct user interactions like row editing and record creation—all through an intuitive UI.

### Views and Features

#### Home Page
- Landing page containing navigation links to various data views and description of application

#### All View (Bank View)
Displays **all available database tables** using a tabbed interface:

- Bank  
- Branch  
- Department  
- Employee  
- Customer  
- Account  
- Card  
- Transaction  
- UserLogin  

#### Employee View
- Presents data and controls specifically for employee-related information

#### Customer View
- Focuses on customer-related tables and operations

#### SQL Search
- Allows users to enter and execute custom SQL queries
- Displays query results dynamically

### Table Interactions

Each table supports the following actions:

- **Insert**: Add new records
- **Edit**: Modify existing data using modals or input fields
- **Delete**: Remove records via API requests

## Server (Backend)

The backend of Oracle-Web is a Node.js/Express server that receives API requests from the client and interacts with an Oracle database to fulfill them. It exposes RESTful routes for reading, inserting, updating, and deleting records from various Oracle database tables

### User Router

- Defines RESTful endpoint such as:
  - `POST /api/query`
  - `POST /api/delete`
  - `POST /api/insert`
  - `POST /api/update`
  - `POST /api/createTable`
  - `POST /api/dropTable`
- Routes are managed in dedicated Express router files (e.g. `index.js`) and imported into the main server entry
- Each route interacts with the database through a query handler

### OracleDB Connection

The server uses the `oracledb` Node.js driver to connect to the Oracle database. Queries are executed through an asynchronous function that handles connection and cleanup automatically.

#### Example: `runOracleQuery(query)`

```js
const oracledb = require("oracledb");

async function runOracleQuery(query, params = []) {
  let connection;

  try {
    // Oracle connection
    connection = await oracledb.getConnection({
      user: process.env.ORACLE_USER,
      password: process.env.ORACLE_PASSWORD,
      connectString: process.env.ORACLE_CONNECT_STRING,
    });

    // Execute the query
    const result = await connection.execute(query, params, { autoCommit: true });
    return result.rows || result;

  } catch (err) {
    console.error("OracleDB Error:", err);
    throw err;

  } finally {
    // Close the connection
    if (connection) {
      try {
        await connection.close();
      } catch (closeErr) {
        console.error("Error closing connection:", closeErr);
      }
    }
  }
}
```

Example API request to drop table. Given a table name will submit query `DROP TABLE ${table} CASCADE CONSTRAINTS`, return success or fail response.
```js
// DROP TABLE
router.post("/dropTable", async (req, res) => {
  const { table } = req.body;

  if (!table) return res.status(400).json({ error: "Missing table name" });

  const sql = `DROP TABLE ${table} CASCADE CONSTRAINTS`;

  try {
    await runOracleQuery(sql);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
```

CREATE TABLE Investment (
  InvID NUMBER PRIMARY KEY,
  Name VARCHAR2(100),
  Amount Number
);

INSERT INTO Investment (InvID, Name, Amount)
VALUES (1, 'High Yield Savings', 5000);


SELECT * FROM Investment
# Oracle-Web
