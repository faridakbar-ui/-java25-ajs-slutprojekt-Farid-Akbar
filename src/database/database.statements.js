"use strict";

const { db } = require("./database.config");

// SQL för att skapa task
const createTaskStmt = db.prepare(`
  INSERT INTO tasks (title, description, category, status, assignedTo, timestamp)
  VALUES (?, ?, ?, ?, ?, ?)
`);

// Hämta alla tasks
const getAllTasksStmt = db.prepare(`
  SELECT * FROM tasks
`);

// Uppdatera task
const updateTaskStmt = db.prepare(`
  UPDATE tasks
  SET status = ?, assignedTo = ?
  WHERE id = ?
`);

// Ta bort task
const deleteTaskStmt = db.prepare(`
  DELETE FROM tasks
  WHERE id = ?
`);

module.exports = {
  createTaskStmt,
  getAllTasksStmt,
  updateTaskStmt,
  deleteTaskStmt
};