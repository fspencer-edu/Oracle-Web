// Oracle router
// Connects to oracle database an calls specific query
// 

import oracledb from 'oracledb';
import express from 'express';
import dotenv from 'dotenv';

dotenv.config({ path: './server/.env' });

oracledb.initOracleClient({
  libDir: '/Users/fiona_spencer/Desk/Databases/Oracle-Web/server/instantclient_23_3'
})

const router = express.Router();

// Connect, get, and commit oracle query
async function runOracleQuery(query) {
  let connection;

  try {
    connection = await oracledb.getConnection({
      user: process.env.ORACLE_USER,
      password: process.env.ORACLE_PASS,
      connectString: process.env.ORACLE_CONNECT_STRING,
    });

    const result = await connection.execute(query, [], {
      outFormat: oracledb.OUT_FORMAT_OBJECT,
      autoCommit: true,
    });

    return result.rows;

  } catch (err) {
    throw err;

  } finally {
    if (connection) {
      try {
        await connection.close();
      } catch (closeErr) {
        console.error('Error closing connection', closeErr);
      }
    }
  }
}

// QUERY
router.post('/query', async (req, res) => {
  const { query } = req.body;

  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }

  try {
    const result = await runOracleQuery(query);
    res.json({ result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE
router.post('/delete', async (req, res) => {
  const { table, row } = req.body;

  if (!table || !row) {
    return res.status(400).json({ error: 'Missing table or row data' });
  }

  const firstColumn = Object.keys(row)[0];
  const firstValue = row[firstColumn];

  const deleteQuery = `
    DELETE FROM ${table}
    WHERE ${firstColumn} = '${firstValue}'
  `;

  try {
    await runOracleQuery(deleteQuery);
    res.json({ success: true, query: deleteQuery });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE
router.post('/update', async (req, res) => {
  const { table, original, updated } = req.body;

  if (!table || !original || !updated) {
    return res.status(400).json({ error: 'Missing parameters' });
  }

  const firstColumn = Object.keys(original)[0];
  const originalFirstValue = original[firstColumn];

  const entries = Object.entries(updated).filter(([key]) => {
    const upper = key.toUpperCase();
    return (
      key !== firstColumn &&
      !upper.includes("DATE") &&
      !upper.includes("LASTLOGIN")
    );
  });

  const setClause = entries
    .map(([key, val]) => `${key} = '${val}'`)
    .join(", ");
  const updateQuery = `
    UPDATE ${table}
    SET ${setClause}
    WHERE ${firstColumn} = '${originalFirstValue}'
  `;

  try {
    await runOracleQuery(updateQuery);
    res.json({ success: true, query: updateQuery });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// INSERT
router.post('/insert', async (req, res) => {
  const { table, data } = req.body;

  if (!table || !data) {
    return res.status(400).json({ error: 'Missing table or data' });
  }
  const columns = Object.keys(data);
  const values = Object.values(data).map(val => `'${val}'`);

  const insertQuery = `
    INSERT INTO ${table} (${columns.join(", ")})
    VALUES (${values.join(", ")})
  `;

  try {
    await runOracleQuery(insertQuery);
    res.json({ success: true, query: insertQuery });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE TABLE
router.post("/createTable", async (req, res) => {
  const { sql } = req.body;

  if (!sql) return res.status(400).json({ error: "Missing SQL string" });

  try {
    await runOracleQuery(sql);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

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

export default router;
