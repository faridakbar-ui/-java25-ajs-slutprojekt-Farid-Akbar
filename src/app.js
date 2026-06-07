"use strict";

const express = require("express");
const path = require("path");

const { taskRouter } = require("./routes/task.route");

const app = express();

// gör att vi kan läsa JSON
app.use(express.json());

// hämtar frontend 
app.use(express.static(path.join(__dirname, "../public")));

// API routes
app.use("/api/tasks", taskRouter);

// 404 sida
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "../public/404.html"));
});

// felhantering
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Serverfel" });
});

module.exports = { app };