# Frontend for MERN_CRUD (HTML/CSS/vanilla JS)

This tiny frontend provides a modern, interactive UI for the server API in this workspace.

Quick start

1. Start the backend server (from repo root):

```bash
node server/index.js
```

2. Serve the `frontend` folder so `fetch` requests can reach the backend. Options:

- Use VS Code Live Server extension (recommended) and open `frontend/index.html`.
- Or use a tiny static server from the command line:

```bash
# from project root
npx serve frontend    # or
cd frontend && python -m http.server 8080
```

3. Open the page (e.g. http://localhost:5000 or http://127.0.0.1:8080 depending on server).

Notes

- Backend base URL used by the UI: `http://localhost:1000/api`. If your backend runs on another host/port, update `API_BASE` in `app.js`.
- If your browser blocks requests due to CORS, enable CORS on the backend quickly by installing the `cors` package and adding `app.use(require('cors')());` in `server/index.js` right after `app.use(express.json());`.

Files

- `index.html` – UI markup
- `styles.css` – modern styles
- `app.js` – vanilla JS: fetch calls and interactions
