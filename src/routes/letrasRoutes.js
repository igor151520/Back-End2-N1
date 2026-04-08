const express = require("express");
const router = express.Router();

const { buscarLetra } = require("../controllers/letrasController");

router.get("/lyrics", buscarLetra);

module.exports = router;