const express = require("express");
const router = express.Router();
const { buscarMusicaCompleta } = require("../controllers/musicaController");

router.get("/search", buscarMusicaCompleta);

module.exports = router;