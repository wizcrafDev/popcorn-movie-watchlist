
export async function searchMovies(searchTerm, page = 1) {
  const params = new URLSearchParams({
    s: searchTerm,
    page: page,
  });

  const response = await fetch(`/api/movies?${params}`);
  const data = await response.json();

  if (!response.ok || data.Response === "False") {
    throw new Error(data.Error || "Unable to search movies.");
  }

  return data;
}

export async function getMovieDetails(imdbID) {
  const params = new URLSearchParams({
    i: imdbID,
  });

  const response = await fetch(`/api/movies?${params}`);
  const data = await response.json();

  if (!response.ok || data.Response === "False") {
    throw new Error(data.Error || "Unable to retrieve movie details.");
  }

  return data;
}
