require("dotenv").config();
const express = require("express");

const spotifyRoutes = require("./routes/spotifyRoutes");
const letrasRoutes = require("./routes/letrasRoutes");
const musicRoutes = require("./routes/musicRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/spotify", spotifyRoutes);
app.use("/lyrics", letrasRoutes);
app.use("/music", musicRoutes);

app.get("/", (req, res) => {
  res.send("API rodando");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});