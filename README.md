# POPCORN 🍿

**Discover. Save. Watch.**

POPCORN is a movie discovery and watchlist web application built with React and Tailwind CSS. It allows users to search for movies, explore movie details, and manage a personal watchlist.

**Live Application:** https://popcorn-movie-watchlist-omega.vercel.app/

![POPCORN Dashboard](./src/assets/dashboard.png)

## Overview

POPCORN uses the OMDb API to retrieve movie information. Users can search for movies, view detailed information, and save movies they want to watch later.

The application also allows users to mark saved movies as watched or remove them from their watchlist. Watchlist data is stored in the browser using `localStorage`, so it remains available after refreshing the page on the same browser.

## Features

- **Movie Search:** Search for movies using their titles.
- **Movie Discovery:** Browse movie search results with posters and basic information.
- **Movie Details:** View additional information, including plot, genre, runtime, director, actors, release date, and IMDb rating.
- **Watchlist:** Add movies to a personal watchlist.
- **Watched Status:** Mark movies as watched or change them back to unwatched.
- **Remove Movies:** Remove movies from the watchlist.
- **Duplicate Prevention:** Prevent the same movie from being added more than once.
- **Local Storage:** Preserve watchlist data across page refreshes.
- **Responsive Interface:** Navigate the application on different screen sizes.

## Technologies Used

| Technology       | Purpose                           |
| ---------------- | --------------------------------- |
| React            | Building the user interface       |
| JavaScript       | Application functionality         |
| Vite             | Development server and build tool |
| Tailwind CSS     | Styling and responsive layouts    |
| React Icons      | Interface icons                   |
| OMDb API         | Movie information and search      |
| Vercel Functions | Backend API endpoint              |
| localStorage     | Watchlist persistence             |

## How It Works

### Movie Search

When a user searches for a movie, the frontend sends a request through the application's API endpoint.

The API endpoint communicates with OMDb and returns the movie information to the frontend.

### Movie Details

When a user selects a movie, the application requests additional information using its IMDb ID.

### Watchlist

Movies added to the watchlist are stored in React state and saved in the browser's `localStorage`.

The watchlist supports:

- Adding movies.
- Preventing duplicates.
- Marking movies as watched.
- Changing watched status.
- Removing movies.

## API Structure

POPCORN uses a Vercel serverless function to communicate with the OMDb API.

```text
Frontend
   |
   v
movieService.js
   |
   v
/api/movies
   |
   v
api/movies.js
   |
   v
OMDb API
   |
   v
Movie Data returned to the frontend
```

The OMDb API key is stored as a server-side environment variable:

```env
OMDB_API_KEY=your_omdb_api_key
```

The API key should not be exposed in frontend code or committed to GitHub.

## Project Structure

```text
popcorn-movie-watchlist/
│
├── api/
│   └── movies.js
│
├── src/
│   ├── assets/
│   │   ├── dashboard.png
│   │   └── popcornIcon.webp
│   │
│   ├── services/
│   │   └── movieService.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

## Running the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/wizcrafDev/popcorn-movie-watchlist.git
```

### 2. Enter the project directory

```bash
cd popcorn-movie-watchlist
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure the API key

Create a `.env` file in the project root and add your OMDb API key:

```env
OMDB_API_KEY=your_omdb_api_key
```

### 5. Start the local development environment

```bash
npx vercel dev
```

This runs the frontend and the Vercel API function locally.

**Note:** `npm run dev` starts the Vite frontend only. The `/api/movies` endpoint requires the Vercel development environment or an equivalent backend setup.

## Available Scripts

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Starts the Vite development server    |
| `npm run build`   | Builds the application for production |
| `npm run preview` | Previews the production build         |
| `npm run lint`    | Runs ESLint checks                    |

## Deployment

The application is deployed using Vercel.

The frontend is built with Vite, while `api/movies.js` is deployed as a serverless function.

The production environment variable `OMDB_API_KEY` is configured in Vercel.

**Live Application:** https://popcorn-movie-watchlist-omega.vercel.app/

## Current Limitations

- Watchlists are stored locally in the browser.
- Watchlist data is not synchronized between different devices.
- User accounts and authentication are not currently implemented.
- Movie information depends on the availability of the OMDb API.

## Future Improvements

- Refactor the main application into reusable React components.
- Implement search pagination.
- Improve movie filtering and discovery.
- Add user authentication and cloud-based watchlist storage.

---

**Built as a practical React project to explore API integration, state management, browser storage, and responsive user interface development.**

## Author

**Nicholas Chukwuma**

Creator and Developer of POPCORN.

- GitHub: [@wizcrafDev](https://github.com/wizcrafDev)
- Project: [POPCORN Movie Watchlist](https://github.com/wizcrafDev/popcorn-movie-watchlist)

Designed and developed as a practical project exploring React development, API integration, application state management, and responsive UI design.
