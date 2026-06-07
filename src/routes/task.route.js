"use strict";

const { Router } = require("express");
const db = require("../database/database.controller");
const { createTaskValidation } = require("../models/tasks.validation");
const { validationResult } = require("express-validator");

const taskRouter = Router();


// hämta alla tasks
taskRouter.get("/", (req, res) => {
  const tasks = db.getAllTasks();
  res.json(tasks);
});


// skapa task
taskRouter.post("/", createTaskValidation, (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const timestamp = new Date().toLocaleString();

  const id = db.createTask({
    title: req.body.title,
    description: req.body.description,
    category: req.body.category,
    status: "new",
    assignedTo: null,
    timestamp
  });

  res.status(201).json({ id });
});


// start task (new → doing)
taskRouter.patch("/:id/start", (req, res) => {
  const id = parseInt(req.params.id);

  const success = db.updateTask(id, "doing", req.body.assignedTo);

  if (!success) {
    return res.status(404).json({ message: "Task finns inte" });
  }

  res.send("task startad");
});


// task klar (doing → done)
taskRouter.patch("/:id/done", (req, res) => {
  const id = parseInt(req.params.id);

  const success = db.updateTask(id, "done", req.body.assignedTo);

  if (!success) {
    return res.status(404).json({ message: "Task finns inte" });
  }

  res.send("task klar");
});


//radera task från databasen
taskRouter.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const success = db.deleteTask(id);

  if (!success) {
    return res.status(404).json({ message: "Task finns inte" });
  }

  res.send("task borttagen");
});


// felmeddelnade
taskRouter.use((req, res) => {
  res.status(404).json({ message: "Route finns inte" });
});

module.exports = { taskRouter };