"use strict";

const { body } = require("express-validator");

// Validering vid skapande
const createTaskValidation = [
  body("title").notEmpty(),
  body("description").notEmpty(),
  body("category").notEmpty()
];

module.exports = {
  createTaskValidation
};