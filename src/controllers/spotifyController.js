const { searchTrack } = require("../services/spotifyService");

async function buscarMusicaSpotify(req, res) {
  try {
    const { term } = req.query;

    if (!term) {
      return res.status(400).json({
        success: false,
        error: "Informe o parâmetro term. Exemplo: /spotify/search?term=yellow",
      });
    }

    const result = await searchTrack(term);

    return res.status(200).json({
      success: true,
      source: "Spotify",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}

module.exports = {
  buscarMusicaSpotify,
};