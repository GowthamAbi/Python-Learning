# Python SkillForge
Original English-language MERN learning application. 27 lessons, 57 visible test cases, six modules. Includes account registration, login, dashboard, Monaco editor, Python execution via Pyodide in a dedicated browser worker, hints, solutions, draft saving and MongoDB completion tracking.

## Local setup
Requires Node.js 20+, npm, MongoDB (local or Atlas), and internet access for Pyodide and Monaco CDN assets.
1. Copy `server/.env.example` to `server/.env` and configure MongoDB URI, a strong random JWT secret and client origin.
2. Copy `client/.env.example` to `client/.env`.
3. From the root run `npm install`, then `npm run install:all`, then `npm run dev`.
4. Open http://localhost:5173, register and start learning.

## Architecture
`client/src/main.jsx` is the UI; `lessons.json` is the curriculum; `client/public/python.worker.js` runs Python and tests. Server routes delegate to controllers; the User model stores password hashes and per-lesson progress. JWT middleware protects progress routes. No server-side execution of learner Python.

## Deployment
Render: root directory `server`, build `npm install`, start `npm start`; set all server environment variables. Netlify: base directory `client`, build `npm run build`, publish `dist` (relative to base); set VITE_API_URL to the Render API URL ending in /api. Set CLIENT_ORIGIN to the exact Netlify origin. Use HTTPS and MongoDB Atlas credentials restricted to this application.

## Scope and limitations
This is a starter release, not a reproduction of PyChallenger. 27 lessons rather than the previously proposed 100 lessons/500 challenges. Projects are small coding exercises. Tests are visible and client-side; users can manipulate completion, so this is not a secure certification system. All lessons are accessible from the sidebar; Next requires completion. Drafts save explicitly, not automatically. No AI mentor, password recovery or admin panel. Pyodide downloads dependencies from a CDN; first runs can take time. Worker timeout is 90 seconds. Do not run untrusted third-party code; browser workers are not a hardened multi-tenant sandbox. JWT is stored locally for convenience. Review security before public production deployment. End-to-end browser/database execution requires local installation and configuration.
