export default async function handler(req, res) {
  const { s, i, page = "1" } = req.query;

  // Check that a search term or IMDb ID was provided
  if (!s && !i) {
    return res.status(400).json({
      Response: "False",
      Error: "A movie search term or IMDb ID is required.",
    });
  }

  // Check that the API key exists on the server
  const apiKey = process.env.OMDB_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      Response: "False",
      Error: "Movie service is not configured.",
    });
  }

  // Prepare the request to OMDb
  const params = new URLSearchParams({
    apikey: apiKey,
    ...(s ? { s, type: "movie", page } : { i, plot: "full" }),
  });

  try {
    const response = await fetch(`https://www.omdbapi.com/?${params}`);

    const data = await response.json();

    return res.status(200).json(data);
  } catch {
    return res.status(500).json({
      Response: "False",
      Error: "Unable to contact the movie service.",
    });
  }
}
