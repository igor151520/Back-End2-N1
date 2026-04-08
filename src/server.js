require("dotenv").config();
const express = require("express");
const spotifyRoutes = require("./routes/spotifyRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// aqui conecta a rota
app.use("/spotify", spotifyRoutes);

app.get("/", (req, res) => {
  res.send("API rodando");
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});