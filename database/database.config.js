"use strict";

// Hämtar SQLite från Node 
const { DatabaseSync } = require("node:sqlite");

// Skapar databas
const db = new DatabaseSync("./app.db");

// Skapar tabell
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    category TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    assignedTo TEXT,
    timestamp TEXT NOT NULL
  );
`);

module.exports = { db };