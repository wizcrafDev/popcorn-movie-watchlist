# POPCORN

**Discover. Save. Watch.** A movie discovery and watchlist web application built with React and Tailwind CSS, powered by the OMDb API and persisted in browser `localStorage`.

![POPCORN Dashboard](./src/assets/dashboard.png)

## Overview

POPCORN lets users search for movies, handle empty or unmatched searches gracefully, and curate a personal watchlist that stays saved across page refreshes. Search results and saved watchlist items are managed separately in state so search errors or empty queries never wipe out a user's saved movies.

## Features

- **Movie Search & Discovery:** Search movies via the OMDb API with loading states, empty-query validation, and clear error feedback (such as `"Movie not found!"` or request failures).
- **Watchlist Management:** Add movies to a dedicated watchlist view, toggle watched status (`Mark Watched` / `Unwatch`), and remove titles from the watchlist.
- **Independent State & Persistence:** Saved watchlist movies (including watched status) persist in `localStorage` without being overwritten when search results reset or fail.
- **Custom Theme Tokens:** Defined palette variables (`--color-accent`, `--color-surface`, `--color-raised`, `--color-background`, `--color-text`, `--color-muted`, `--color-border`, `--color-success`, `--color-error`) paired with Tailwind CSS utilities and `DM Sans` typography.

## Tech Stack

- **Frontend:** React, JSX
- **Styling:** Tailwind CSS, custom CSS theme variables, DM Sans
- **API:** OMDb API
- **Persistence:** Browser `localStorage`

## Project Structure

```text
popcorn/
├── assets/
│   └── dashboard.png      # Dashboard screenshot used in documentation
├── public/
├── src/
│   ├── App.jsx            # Main application, search & watchlist logic, UI
│   ├── index.css          # Theme variables, Tailwind import, base styles
│   └── main.jsx           # Application entry point
├── .env                   # Local environment variables (gitignored)
├── .gitignore
├── package.json
└── README.md
```
