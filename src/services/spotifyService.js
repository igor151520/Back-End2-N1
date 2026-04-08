const axios = require("axios");

async function getSpotifyToken() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

  console.log("CLIENT ID carregado?", !!clientId);
  console.log("CLIENT SECRET carregado?", !!clientSecret);

  if (!clientId || !clientSecret) {
    throw new Error("Credenciais do Spotify não configuradas no .env");
  }

  try {
    const body = new URLSearchParams();
    body.append("grant_type", "client_credentials");

    const response = await axios.post(
      "https://accounts.spotify.com/api/token",
      body.toString(),
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization:
            "Basic " +
            Buffer.from(`${clientId}:${clientSecret}`).toString("base64"),
        },
      }
    );

    return response.data.access_token;
  } catch (error) {
    console.error(
      "Erro ao gerar token:",
      error.response?.data || error.message
    );
    throw new Error("Falha ao autenticar no Spotify");
  }
}

async function searchTrack(term) {
  const token = await getSpotifyToken();

  const response = await axios.get("https://api.spotify.com/v1/search", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      q: term,
      type: "track",
      limit: 1,
    },
  });

  const track = response.data?.tracks?.items?.[0];

  if (!track) {
    throw new Error("Nenhuma música encontrada.");
  }

  return {
    trackName: track.name,
    artistName: track.artists[0].name,
    albumName: track.album.name,
    albumImage: track.album.images?.[0]?.url || null,
    spotifyUrl: track.external_urls?.spotify || null,
  };
}

module.exports = {
  searchTrack,
};