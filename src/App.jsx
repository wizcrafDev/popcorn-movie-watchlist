import { useState, useEffect } from "react";
import { searchMovies, getMovieDetails } from "./services/movieService";

import popcornIcon from "./assets/popcornIcon.webp";
import {
  LuCompass,
  LuBookmark,
  LuSearch,
  LuFilm,
  LuPlus,
  LuStar,
  LuCircleCheck,
  LuClock,
  LuTrash2,
  LuArrowLeft,
  LuMenu,
  LuX,
} from "react-icons/lu";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const totalPages = Math.ceil(totalResults / 10);
  const [detailsIsLoading, setDetailsIsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activePage, setActivePage] = useState("discover");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const savedWatchlist = localStorage.getItem("watchlist");

      return savedWatchlist ? JSON.parse(savedWatchlist) : [];
    } catch (error) {
      console.error("Could not load watchlist:", error);
      return [];
    }
  });

  function addToWatchlist(movie) {
    setWatchlist((currentWatchlist) => {
      const alreadySaved = currentWatchlist.some(
        (savedMovie) => savedMovie.imdbID === movie.imdbID,
      );

      if (alreadySaved) {
        return currentWatchlist;
      }

      return [
        ...currentWatchlist,
        {
          ...movie,
          watched: false,
          addedAt: Date.now(),
        },
      ];
    });
  }

  function toggleWatched(imdbID) {
    setWatchlist((currentWatchlist) =>
      currentWatchlist.map((movie) =>
        movie.imdbID === imdbID ? { ...movie, watched: !movie.watched } : movie,
      ),
    );
  }

  function handleRemoveFromWatchlist(imdbID) {
    setWatchlist((prevWatchlist) =>
      prevWatchlist.filter((movie) => movie.imdbID !== imdbID),
    );
  }

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  async function handleSearch(page = 1) {
    const query = searchTerm.trim();

    if (!query) {
      setMovies([]);
      setError("Please enter a movie title to search.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setMovies([]);
      setCurrentPage(page);

      // First, search for movies
      const results = await searchMovies(query, page);

      setTotalResults(Number(results.totalResults) || 0);

      if (!results.Search || results.Search.length === 0) {
        setMovies([]);
        setTotalResults(0);
        setError("No movies found. Try another title.");
        return;
      }

      // Then retrieve the genre and rating for each movie
      const detailedMovies = await Promise.all(
        results.Search.map(async (movie) => {
          try {
            const details = await getMovieDetails(movie.imdbID);

            return {
              ...movie,
              Genre: details.Genre,
              imdbRating: details.imdbRating,
            };
          } catch (error) {
            console.error(`Could not load details for ${movie.Title}:`, error);

            return {
              ...movie,
              Genre: "Genre unavailable",
              imdbRating: "N/A",
            };
          }
        }),
      );

      setMovies(detailedMovies);
    } catch (error) {
      setMovies([]);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }
  async function handleMovieSelect(imdbID) {
    try {
      setDetailsIsLoading(true);
      setDetailsError("");
      setSelectedMovie(null);

      const movieDetails = await getMovieDetails(imdbID);

      setSelectedMovie(movieDetails);
      setActivePage("details");
    } catch (error) {
      setDetailsError(error.message);
    } finally {
      setDetailsIsLoading(false);
    }
  }
  return (
    <div className="min-h-screen bg-[#0B0D10] text-[#F4F5F7]">
      {/* SIDEBAR */}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[240px] flex-col border-r border-[#29313A] bg-[#14181E] p-5 transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        {/* LOGO AND CLOSE BUTTON */}
        <div className="relative mb-12 flex items-center gap-2">
          <img
            src={popcornIcon}
            alt="POPCORN logo"
            className="h-10 w-10 shrink-0 object-contain"
          />
          <div>
            <h1 className="text-2xl font-extrabold tracking-wide text-[#FFC857]">
              POP<span className="text-white">CORN.</span>
            </h1>
            <p className="mt-1 text-xs text-[#9AA4B2]">
              Discover. Save. Watch.
            </p>
          </div>

          {/* MOBILE CLOSE BUTTON */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="absolute -right-2 -top-3 rounded-lg p-1 text-[#9AA4B2] transition hover:bg-[#1B2129] hover:text-[#FFC857] md:hidden"
            aria-label="Close sidebar"
          >
            <LuX size={22} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="flex w-full flex-col gap-3">
          {/* DISCOVER */}
          <button
            onClick={() => {
              setActivePage("discover");
              setIsSidebarOpen(false);
            }}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
              activePage === "discover"
                ? "bg-[#FFC857] text-[#0B0D10]"
                : "text-[#9AA4B2] hover:bg-[#1B2129] hover:text-white"
            }`}
          >
            <LuCompass size={20} className="shrink-0" />
            <span>Discover</span>
          </button>

          {/* WATCHLIST */}
          <button
            onClick={() => {
              setActivePage("watchlist");
              setIsSidebarOpen(false);
            }}
            className={`flex w-full items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
              activePage === "watchlist"
                ? "bg-[#FFC857] text-[#0B0D10]"
                : "text-[#9AA4B2] hover:bg-[#1B2129] hover:text-white"
            }`}
          >
            <span className="flex min-w-0 flex-1 items-center gap-3">
              <LuBookmark size={20} className="shrink-0" />
              <span className="truncate">My Watchlist</span>
            </span>

            <span
              className={`shrink-0 rounded-full px-2 py-1 text-xs ${
                activePage === "watchlist"
                  ? "bg-[#0B0D10] text-[#FFC857]"
                  : "bg-[#29313A] text-[#FFC857]"
              }`}
            >
              {watchlist.length}
            </span>
          </button>
        </nav>

        {/* SIDEBAR FOOTER */}
        <div className="mt-auto border-t border-[#29313A] pt-5">
          <p className="text-center text-[10px] tracking-widest text-[#9AA4B2]">
            YOUR PERSONAL MOVIE SPACE
          </p>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen md:ml-[220px]">
        {/* TOP HEADER */}
        <header className="flex h-[76px] items-center justify-between border-b border-[#29313A] px-6 md:px-10">
          {/* MOBILE HAMBURGER BUTTON */}
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="mr-3 rounded-lg bg-[#14181E] p-2 text-[#FFC857] shadow-lg transition hover:bg-[#1B2129] md:hidden"
            aria-label="Open sidebar"
          >
            <LuMenu size={24} />
          </button>
          <div className="flex flex-1 items-center">
            <p className="text-sm text-[#9AA4B2]">Welcome to POPCORN</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B2129] text-[#FFC857]">
              🍿
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        {activePage === "discover" && (
          <section id="discover" className="px-6 py-10 md:px-10">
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
              <LuSearch className="text-muted" size={20} />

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
                onClick={() => handleSearch(1)}
                className="rounded-lg bg-[#ffc857] px-5 py-2 text-2 text-sm font-semibold text-[#0B0D10] transition hover:bg-[#f5b93d]"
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
              <>
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                  {movies.map((movie) => {
                    const isSaved = watchlist.some(
                      (savedMovie) => savedMovie.imdbID === movie.imdbID,
                    );

                    return (
                      <div
                        key={movie.imdbID}
                        onClick={() => handleMovieSelect(movie.imdbID)}
                        className="group cursor-pointer overflow-hidden rounded-xl bg-[#14181E] transition duration-300 hover:-translate-y-1 hover:bg-[#1B2129] hover:shadow-xl"
                      >
                        {/* Movie Poster */}
                        <div className="relative">
                          {movie.Poster && movie.Poster !== "N/A" ? (
                            <img
                              src={movie.Poster}
                              alt={`${movie.Title} poster`}
                              className="aspect-[2/3] w-full object-cover"
                            />
                          ) : (
                            <div className="flex aspect-[2/3] items-center justify-center bg-[#1B2129]">
                              <LuFilm size={40} className="text-[#9AA4B2]" />
                            </div>
                          )}

                          {/* IMDb Rating */}
                          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-[#0B0D10]/90 px-3 py-1.5">
                            <LuStar size={14} className="text-[#FFC857]" />

                            <span className="text-xs font-bold text-white">
                              {movie.imdbRating && movie.imdbRating !== "N/A"
                                ? movie.imdbRating
                                : "N/A"}
                            </span>
                          </div>
                        </div>

                        {/* Movie Information */}
                        <div className="p-3">
                          <h3 className="truncate text-base font-bold text-[#F4F5F7] group-hover:text-[#FFC857]">
                            {movie.Title}
                          </h3>

                          <p className="mt-1 text-xs text-[#9AA4B2]">
                            {movie.Year}
                          </p>

                          <p className="mt-2 truncate text-sm text-[#9AA4B2]">
                            {movie.Genre || "Genre unavailable"}
                          </p>

                          {/* Add to Watchlist */}
                          <div className="mt-3 flex justify-end">
                            <button
                              title={
                                isSaved
                                  ? "Already in Watchlist"
                                  : "Add to Watchlist"
                              }
                              aria-label={
                                isSaved
                                  ? `${movie.Title} is already in your Watchlist`
                                  : `Add ${movie.Title} to Watchlist`
                              }
                              disabled={isSaved}
                              onClick={(event) => {
                                event.stopPropagation();
                                addToWatchlist(movie);
                              }}
                              className={`group/add flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition duration-200 ${
                                isSaved
                                  ? "cursor-default bg-green-600"
                                  : "bg-[#FFC857] text-[#0B0D10] hover:scale-110 hover:bg-[#eab447] hover:shadow-[0_0_15px_rgba(255,200,87,0.45)]"
                              }`}
                            >
                              {isSaved ? (
                                <LuCircleCheck size={20} />
                              ) : (
                                <LuPlus size={20} />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {totalPages > 1 && (
                  <div className="mt-10 flex items-center justify-center gap-6">
                    <button
                      onClick={() => handleSearch(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="rounded-lg border border-[#303A49] px-4 py-2 text-sm text-white transition hover:bg-[#303A49] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>

                    <span className="text-sm text-muted">
                      Page {currentPage} of {totalPages}
                    </span>

                    <button
                      onClick={() => handleSearch(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="rounded-lg border border-[#303A49] px-4 py-2 text-sm text-white transition hover:bg-[#303A49] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <p className="py-10 text-center text-[#9AA4B2]">
                Search for a movie to discover something to watch.
              </p>
            )}
          </section>
        )}

        {/* MY WATCHLIST */}
        {activePage === "watchlist" && (
          <section
            id="watchlist"
            className="border-t border-[#29313A] px-6 py-10 md:px-10"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold">My Watchlist</h2>

              <p className="mt-2 text-sm text-[#9AA4B2]">
                Movies you've saved to watch later.
              </p>
            </div>

            {watchlist.length === 0 ? (
              <p className="py-10 text-center text-[#9AA4B2]">
                Your watchlist is empty. Discover movies and save the ones you
                want to watch.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {watchlist.map((movie) => (
                  <div
                    key={movie.imdbID}
                    className="overflow-hidden rounded-xl border border-[#29313A] bg-[#14181E]"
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
                      <h3 className="truncate font-semibold">{movie.Title}</h3>

                      <p className="mt-1 text-sm text-[#9AA4B2]">
                        {movie.Year}
                      </p>
                    </div>
                    <button
                      onClick={() => toggleWatched(movie.imdbID)}
                      className={`mt-3 w-full rounded-lg px-3 py-2 text-sm font-semibold transition ${
                        movie.watched
                          ? "bg-[#1B2129] text-[#7BC8A4] hover:bg-[#29313A]"
                          : "bg-[#FFC857] text-[#0B0D10] hover:bg-[#eab447]"
                      }`}
                    >
                      {movie.watched ? "Mark as Unwatched" : "Mark as Watched"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveFromWatchlist(movie.imdbID)}
                      aria-label={`Remove ${movie.Title} from watchlist`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-raised px-3 py-1.5 text-xs font-semibold text-muted transition hover:border-error/60 hover:bg-error/15 hover:text-error active:scale-[0.98]"
                    >
                      <span aria-hidden="true">×</span>
                      <span>Remove</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* MOVIE DETAILS */}
        {activePage === "details" && (
          <section className="px-6 py-10 md:px-10">
            {detailsIsLoading ? (
              <p className="py-10 text-center text-[#9AA4B2]">
                Loading movie details...
              </p>
            ) : detailsError ? (
              <p className="py-10 text-center text-[#F17878]">{detailsError}</p>
            ) : selectedMovie ? (
              <div className="flex flex-col gap-8 md:flex-row">
                {/* MOVIE POSTER */}
                <div className="w-full max-w-xs shrink-0">
                  {selectedMovie.Poster !== "N/A" ? (
                    <img
                      src={selectedMovie.Poster}
                      alt={`${selectedMovie.Title} poster`}
                      className="w-full rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[2/3] items-center justify-center rounded-xl bg-[#1B2129] text-5xl">
                      🎬
                    </div>
                  )}
                </div>

                {/* MOVIE INFORMATION */}
                <div className="flex-1">
                  <p className="mb-3 text-sm font-semibold text-[#FFC857]">
                    {selectedMovie.Year} · {selectedMovie.Runtime}
                  </p>

                  <h2 className="text-3xl font-bold md:text-4xl">
                    {selectedMovie.Title}
                  </h2>

                  <p className="mt-3 text-sm text-[#9AA4B2]">
                    {selectedMovie.Genre}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <span className="rounded-lg bg-[#1B2129] px-4 py-2 text-sm">
                      IMDb: ⭐ {selectedMovie.imdbRating}
                    </span>

                    <span className="rounded-lg bg-[#1B2129] px-4 py-2 text-sm">
                      {selectedMovie.Rated}
                    </span>
                  </div>

                  <div className="mt-8">
                    <h3 className="text-lg font-semibold">Overview</h3>

                    <p className="mt-3 max-w-2xl leading-7 text-[#9AA4B2]">
                      {selectedMovie.Plot}
                    </p>
                  </div>

                  <div className="mt-8 space-y-4 text-sm">
                    <p>
                      <span className="text-[#9AA4B2]">Director: </span>
                      {selectedMovie.Director}
                    </p>

                    <p>
                      <span className="text-[#9AA4B2]">Cast: </span>
                      {selectedMovie.Actors}
                    </p>

                    <p>
                      <span className="text-[#9AA4B2]">Writer: </span>
                      {selectedMovie.Writer}
                    </p>

                    <p>
                      <span className="text-[#9AA4B2]">Released: </span>
                      {selectedMovie.Released}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
