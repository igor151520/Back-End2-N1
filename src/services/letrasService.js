const axios = require("axios");

const BASE_URL = "https://api.lyrics.ovh/v1";

async function getLyrics(artist, title) {
  try {
    const response = await axios.get(
      `${BASE_URL}/${encodeURIComponent(artist)}/${encodeURIComponent(title)}`
    );

    // Se não vier letra
    if (!response.data || !response.data.lyrics) {
      return { lyrics: null };
    }

    return { lyrics: response.data.lyrics };
  } catch (error) {
    // Aqui mostramos a causa real do erro
    if (error.response) {
      // erro retornado pela API
      console.error("Erro da API Lyrics.ovh:", error.response.status, error.response.statusText);
      return { lyrics: null };
    } else if (error.request) {
      // requisição feita mas sem resposta
      console.error("Sem resposta da API Lyrics.ovh:", error.message);
      return { lyrics: null };
    } else {
      // outro erro
      console.error("Erro ao criar requisição:", error.message);
      return { lyrics: null };
    }
  }
}

module.exports = { getLyrics };