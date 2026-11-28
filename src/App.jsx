import { useState, useEffect } from "react";
import { searchMovies } from "./services/movieService";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [watchlist, setWatchlist] = useState(() => {
    const savedWatchlist = localStorage.getItem("watchlist");
    return savedWatchlist ? JSON.parse(savedWatchlist) : [];
  });

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSearch() {
    try {
      setLoading(true);
      setError("");

      const results = await searchMovies(searchTerm);

      setMovies(results.Search);
    } catch (error) {
      setError(error.message);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F4F5F7]">
      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 hidden h-screen w-[220px] border-r border-[#29313A] bg-[#14181E] p-6 md:flex md:flex-col">
        {/* LOGO */}
        <div className="mb-12">
          <h1 className="text-2xl font-extrabold tracking-wide text-[#FFC857]">
            POPCORN<span className="text-white">.</span>
          </h1>
          <p className="mt-1 text-xs text-[#9AA4B2]">Discover. Save. Watch.</p>
        </div>

        {/* NAVIGATION */}
        <nav className="flex flex-col gap-2">
          <a
            href="#discover"
            className="flex items-center gap-3 rounded-lg bg-[#FFC857] px-4 py-3 font-semibold text-[#0B0D10]"
          >
            <span>⌂</span>
            Discover
          </a>

          <a
            href="#watchlist"
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-[#9AA4B2] transition hover:bg-[#1B2129] hover:text-white"
          >
            <span>♡</span>
            My Watchlist
          </a>
        </nav>

        {/* SIDEBAR FOOTER */}
        <div className="mt-auto border-t border-[#29313A] pt-5">
          <p className="text-xs text-[#9AA4B2]">YOUR PERSONAL MOVIE SPACE</p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen md:ml-[220px]">
        {/* TOP HEADER */}
        <header className="flex h-[76px] items-center justify-between border-b border-[#29313A] px-6 md:px-10">
          <div>
            <p className="text-sm text-[#9AA4B2]">Welcome to POPCORN</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B2129] text-[#FFC857]">
              🍿
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <section className="px-6 py-10 md:px-10">
          <div className="mb-8">
            <p className="mb-2 text-sm font-medium text-[#FFC857]">
              YOUR NEXT MOVIE STARTS HERE
            </p>

            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              Discover Movies
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#9AA4B2]">
              Explore movies, discover new favourites, and build your personal
              watchlist.
            </p>
          </div>

          {/* SEARCH BAR */}
          <div className="mb-10 flex max-w-2xl items-center gap-3 rounded-xl border border-[#29313A] bg-[#14181E] px-4 py-3">
            <span className="text-[#9AA4B2]">⌕</span>

            <input
              type="text"
              placeholder="Search for movies..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleSearch();
                }
              }}
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#687383]"
            />

            <button
              onClick={handleSearch}
              className="rounded-lg bg-[ffc857] px-5 py-2 text-2 text-sm font-semibold text-[0B0D10] transition hover:bg-[#f5b93d]"
            >
              Search
            </button>
          </div>

          {/* MOVIE SECTION */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">Popular Movies</h3>

              <p className="mt-1 text-sm text-[#9AA4B2]">
                Movies worth adding to your watchlist
              </p>
            </div>
          </div>

          {/* MOVIE RESULTS */}

          {loading ? (
            <p className="py-10 text-center text-[#9AA4B2]">
              Searching for movies...
            </p>
          ) : error ? (
            <p className="py-10 text-center text-[#F17878]">{error}</p>
          ) : movies.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {movies.map((movie) => (
                <div
                  key={movie.imdbID}
                  className="overflow-hidden rounded-xl border border-[#29313A] bg-[#14181E] transition hover:-translate-y-1"
                >
                  <div className="aspect-[2/3] overflow-hidden bg-[#1B2129]">
                    {movie.Poster !== "N/A" ? (
                      <img
                        src={movie.Poster}
                        alt={`${movie.Title} poster`}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-4xl">
                        🎬
                      </div>
                    )}
                  </div>

                  <div className="p-3">
                    <h3 className="truncate font-semibold text-[#F4F5F7]">
                      {movie.Title}
                    </h3>

                    <p className="mt-1 text-sm text-[#9AA4B2]">{movie.Year}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-10 text-center text-[#9AA4B2]">
              Search for a movie to discover something to watch.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
