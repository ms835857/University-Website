# University Website · Local guide

## Requirements

React, Node.js and Express

## Setup and review

Inspect the root, backend and frontend package scripts before installing dependencies with `npm ci` in each folder. The root development command is `npm run dev`. Resolve the undefined Express reference in `backend/server.js` and complete the database setup before expecting a working API.

## Verify the result

Open Courses and Students with fictional data. Check for failed requests. The root test script is a placeholder that exits with an error.

## Before sharing

Keep upstream authorship and the existing license. Use fictional student records.

[Recorded checks](../PROJECT_STATUS.md)

## Static demo

In `frontend`, run `npm ci` and then `PUBLIC_URL=/University-Website REACT_APP_DEMO=true npm run build`. The Pages build uses hash navigation and fictional records from `src/directory.js`. It does not require an API or support writes. Local development without the demo flag uses the existing API.
