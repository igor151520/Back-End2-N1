const axios = require("axios");

const BASE_URL = "https://api.lyrics.ovh/v1";

async function getLyrics(artist, title) {
  try {
    const response = await axios.get(
      `${BASE_URL}/${encodeURIComponent(artist)}/${encodeURIComponent(title)}`
    );

    if (!response.data || !response.data.lyrics) {
      return { lyrics: null };
    }

    return { lyrics: response.data.lyrics };
  } catch (error) {
    if (error.response) {
      console.error(
        "Erro da API Lyrics.ovh:",
        error.response.status,
        error.response.statusText
      );
      return { lyrics: null };
    } else if (error.request) {
      console.error("Sem resposta da API Lyrics.ovh:", error.message);
      return { lyrics: null };
    } else {
      console.error("Erro ao criar requisição:", error.message);
      return { lyrics: null };
    }
  }
}

module.exports = { getLyrics };