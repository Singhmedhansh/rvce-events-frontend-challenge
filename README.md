# RVCE Campus Events - Frontend Challenge

A premium, single-page application built to browse, explore, and bookmark 12,000 campus events.

## How to run the project locally

1. Ensure you have Node.js installed.
2. Clone this repository and navigate into the project directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser to the URL provided in the terminal (usually `http://localhost:5173`).

### Configuring Data Source
By default, the application will fallback to using the local `events.json` located in the `public` directory.
To use the live URL or explicitly test the environment variable requirement, create a `.env` file in the root of the project with:
```
VITE_DATA_SOURCE=https://pub-d6db99c9b68842a5b6f527e86583f256.r2.dev/events.json
```
Or for local explicitly:
```
VITE_DATA_SOURCE=./events.json
```

## Additional Features Built

Beyond the minimum requirements (Event Feed, Event Detail, Bookmarks), I implemented the following thoughtful additions to make the app genuinely useful and premium for students:

- **Premium Cream/Taupe Aesthetic**: Instead of basic colors, the app uses a highly refined, professional color palette centered around warm cream, taupe, and off-white tones, with a beautiful dark mode alternative.
- **Smart Animations & Micro-interactions**: Smooth fade-up staggering on cards, scale effects on hover, elevated pill-shape transitions on the search bar, and custom loading spinners.
- **Robust Error Handling**: The 12,000 event dataset intentionally includes missing fields and inconsistent timestamps (mixed string and integer types). The app safely normalizes these edge cases without crashing.
- **High-Performance Pagination**: Implemented lightweight client-side pagination on the Event Feed to render the massive 12,000 item list efficiently without overwhelming the DOM.
- **Client-Side Search & Filtering**: Students can instantly search events by Title, Host Club, or Tags.
- **Persistent Bookmarks**: Saved events are stored in the browser's `localStorage` so students don't lose their personalized list across sessions.
- **Capacity Indicators**: Events show distinct tags when they are cancelled or completely full based on max capacity.
