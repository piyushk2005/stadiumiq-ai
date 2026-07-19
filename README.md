# StadiumIQ AI

An AI-powered smart stadium assistant for large-scale events like the FIFA World Cup 2026 —
built with plain **HTML, CSS, and vanilla JavaScript** (no React, no build step) plus
**Bootstrap 5.3**, **a hand-authored CSS design layer**, **Firebase**, **Google Maps**,
**Motion** (formerly Framer Motion), and a **Python (Flask)** microservice for Gemini AI,
crowd-density forecasting, and ticket-fraud checks.

## Run the frontend (no build step required)

```bash
cd frontend
python -m http.server 8000
```

Then open http://localhost:8000/index.html. (Opening the file directly via `file://`
will break the `<script type="module">` imports — always serve it.)

## Run the AI microservice

```bash
cd ai-service
python -m venv venv

# Windows (PowerShell)
venv\Scripts\Activate.ps1
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
cp .env.example .env   # then fill in GEMINI_API_KEY and TICKET_SECRET
python app.py
```

The frontend expects it at `http://localhost:5000` — see `frontend/src/services/geminiService.js`.

## What's wired up vs. stubbed

- **Wired up and working:** all 10 pages, shared navbar/footer/theme components, dark mode
  (Bootstrap + custom CSS together), i18n (EN/HI/ES/FR), voice input/output, the crowd
  heatmap + Chart.js trend line, the Flask endpoints (`/api/ask-gemini`,
  `/api/predict-density`, `/api/validate-ticket`), PWA manifest + service worker.
- **Stubbed for you to connect:** `frontend/src/services/firebase.js` (needs your own
  Firebase project config), `mapsService.js` (needs a Google Maps API key), and
  `useAuth.js` (currently a `localStorage`-backed demo sign-in — swap in real Firebase Auth
  when you're ready).

## Folder structure

See the full project guide for the complete build-out plan, feature list, deployment
steps, and demo script. This scaffold gives you a running skeleton to build on top of.
