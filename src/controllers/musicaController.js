const { searchTrack } = require("../services/spotifyService");
const { getLyrics } = require("../services/letrasService");

async function buscarMusicaCompleta(req, res) {
  try {
    const { term } = req.query;

    if (!term) {
      return res.status(400).json({
        success: false,
        error: "Informe o parâmetro term",
      });
    }

    // 1. Busca no Spotify
    const spotifyData = await searchTrack(term);

    // 2. Usa os dados do Spotify para buscar a letra
    const lyricsData = await getLyrics(
      spotifyData.artistName,
      spotifyData.trackName
    );

    // 3. Retorna tudo junto
    return res.status(200).json({
      success: true,
      source: ["Spotify", "Lyrics.ovh"],
      data: {
        trackName: spotifyData.trackName,
        artistName: spotifyData.artistName,
        albumName: spotifyData.albumName,
        albumImage: spotifyData.albumImage,
        spotifyUrl: spotifyData.spotifyUrl,
        lyrics: lyricsData.lyrics || "Letra não encontrada",
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
}

module.exports = { buscarMusicaCompleta };