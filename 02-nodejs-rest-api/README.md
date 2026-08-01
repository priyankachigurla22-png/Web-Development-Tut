# Node.js REST API Learning Project

This project teaches the backend basics with Express and an in-memory notes store.

## What you will learn

- How Express applications are built
- How to split routes, controllers, and services
- How to validate request payloads
- How to filter, sort, and paginate request results
- How to return HTTP status codes correctly
- How to centralize error handling
- How to expose a stats endpoint from shared state

## Endpoints

- `GET /health` - basic health check
- `GET /api/notes` - list notes
- `GET /api/notes/search?q=...&status=...&sort=...&page=...&limit=...` - filter and paginate notes
- `GET /api/notes/stats` - get counts and ratios for the current notes collection
- `GET /api/notes/:noteId` - get one note
- `POST /api/notes` - create a note
- `PUT /api/notes/:noteId` - update a note
- `DELETE /api/notes/:noteId` - delete a note

## Run it

```bash
cd 02-nodejs-rest-api
npm install
npm run dev
```

## What to read first

1. [src/server.js](src/server.js) - the app startup entry point.
2. [src/app.js](src/app.js) - middleware and route wiring.
3. [src/routes/noteRoutes.js](src/routes/noteRoutes.js) - HTTP methods, query routes, and URLs.
4. [src/controllers/noteController.js](src/controllers/noteController.js) - request handling, query parsing, and validation.
5. [src/services/noteStore.js](src/services/noteStore.js) - data storage logic and derived stats.
