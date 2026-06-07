"use strict";

const stmts = require("./database.statements");

// Hämta alla tasks
const getAllTasks = () => {
  const rows = stmts.getAllTasksStmt.all();

  return rows.map((row) => ({
    id: row.id,
    title: row.title,
    description: row.description,
    category: row.category,
    status: row.status,
    assignedTo: row.assignedTo,
    timestamp: row.timestamp
  }));
};

// Skapa task
const createTask = (task) => {
  const result = stmts.createTaskStmt.run(
    task.title,
    task.description,
    task.category,
    task.status,
    task.assignedTo,
    task.timestamp
  );

  return result.lastInsertRowid;
};

// Uppdatera task 
const updateTask = (id, status, assignedTo) => {
  const result = stmts.updateTaskStmt.run(status, assignedTo, id);
  return result.changes > 0;
};

// Ta bort task
const deleteTask = (id) => {
  const result = stmts.deleteTaskStmt.run(id);
  return result.changes > 0;
};

module.exports = {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask
};