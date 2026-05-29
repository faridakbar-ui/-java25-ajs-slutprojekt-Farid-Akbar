"use strict";

const { app } = require("./app");

const PORT = 3000;

// startar server
app.listen(PORT, () => {
  console.log("Server kör på port " + PORT);
});