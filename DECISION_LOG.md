# Decision Log

## 2026-05-18

- Chose Vite over Next.js because the assessment is a client-side product showcase with no server rendering requirement.
- Used React Query for loading, caching, and error handling instead of manual `useEffect` data fetching.
- Kept the auth flow local and token-based so the login/logout behavior stays easy to test in Mockoon.
- Filtered products on the client to keep the UI responsive and make the mock API simpler.
- Generated 120 products from a deterministic catalog recipe to keep the dataset realistic and repeatable.
- Used an SVG-based artwork generator so the showcase has product visuals without depending on external image hosting.
- Added Docker Compose so the app and Mockoon API can be run together in a review environment.
