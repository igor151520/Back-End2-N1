const express = require("express");
const router = express.Router();
const { buscarMusicaSpotify } = require("../controllers/spotifyController");

router.get("/search", buscarMusicaSpotify);

module.exports = router;