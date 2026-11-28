const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = "https://www.omdbapi.com";

export async function searchMovies(searchTerm, page = 1) {
  const params = new URLSearchParams({
    apikey: API_KEY,
    s: searchTerm,
    type: "movie",
    page: page,
  });

  const response = await fetch(`${BASE_URL}?${params}`);
  const data = await response.json();

  if (data.response === "False") {
    throw new Error(data.Error);
  }
  return data;
}
export async function getMovieDetails(imdbID) {
  const params = new URLSearchParams({
    apiKey: API_KEY,
    i: imdbID,
    plot: "full",
  });

  const response = await fetch(`${BASE_URL}?${params}`);

  const data = await response.json();
  if (data.response === "False") {
    throw new Error(data.Error);
  }
  return data;
}
