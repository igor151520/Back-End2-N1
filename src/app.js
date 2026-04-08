const express = require("express");
const letrasRoutes = require("./routes/letrasRoutes");

const app = express();

app.use(express.json());
app.use("/api", letrasRoutes);

module.exports = app;