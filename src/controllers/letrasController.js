const { getLyrics } = require("../services/letrasService");

const buscarLetra = async (req, res) => {
  try {
    const { artist, title } = req.query;

    if (!artist || !title) {
      return res.status(400).json({
        erro: "Informe os parâmetros 'artist' e 'title'",
      });
    }

    const { lyrics } = await getLyrics(artist, title);

    if (!lyrics) {
      return res.status(404).json({
        erro: "Letra não encontrada ou API fora do ar",
      });
    }

    return res.json({
      artista: artist,
      musica: title,
      letra: lyrics,
    });
  } catch (error) {
    return res.status(500).json({
      erro: error.message,
    });
  }
};

module.exports = { buscarLetra };