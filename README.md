# NEXUS-AI 2027 — VCET International Conference Portal

Official web application for **NEXUS-AI 2027** (*International Conference on Next-Generation Intelligence for Science, Engineering, Management and Sustainable Development*), organised under **VIDYASTRA 2027, the TechFest of VCET**.

## Conference Snapshot
- **Date:** Saturday, 20 March 2027
- **Mode:** Hybrid (Online and Offline)
- **Venue:** Vidyavardhini's College of Engineering and Technology (VCET), K.T. Marg, Vasai Road (W), Dist. Palghar, Maharashtra 401202
- **Publication:** Selected peer-reviewed papers will be considered for publication in Scopus-indexed proceedings/book series. Publication partner details will be announced on confirmation.

## Project Structure
```text
nexus-ai-2027-vcet/
├── frontend/                 # React + Vite + Tailwind CSS (Vercel Root Directory)
│   ├── public/assets/        # Institutional crests & committee portrait slots
│   │   └── committee/        # Drop .jpg portraits here (vikas-vartak.jpg, etc.)
│   └── src/
├── backend/                  # Optional Node.js + Express + MongoDB + JWT API
│   ├── .env.example
│   └── server.js
├── .gitignore
└── README.md
```

## Local Development

### Full-Stack (Frontend + Backend Together)
From the repository root (`nexus-ai-2027-vcet/`):
```bash
npm run dev
```
This starts the Express API on `http://localhost:5000` and the Vite React app on `http://localhost:5173` (with `/api` automatically proxied to `:5000`).

### 1. Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
To build for production:
```bash
npm run build
```

### 2. Backend (Express + MongoDB + JWT)
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
The API listens on `http://localhost:5000`. In production (e.g. Vercel + Render/Railway), set `VITE_API_BASE_URL` in `frontend/.env` to your deployed backend URL. Without a live backend, `/admin` falls back to local JWT preview mode (`admin@vcet.edu.in` / `ChangeMe@Nexus2027`).

## Vercel Deployment Notes
- Set **Root Directory** to `frontend`.
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- Add a rewrite for SPA routes (`/admin`) in Vercel or via `vercel.json` if needed.

## Committee Portrait Assets
Place official portraits in `frontend/public/assets/committee/`:
- `vikas-vartak.jpg`
- `shantaram-jadhav.jpg`
- `pandurang-naik.jpg`
- `pd-kodolikar.jpg`
- `bhausaheb-mohol.jpg`
- `hasmukhbhai-shah.jpg`
- `rakesh-himte.jpg`

Missing image files automatically fall back to clean institutional initials/crest SVG avatars.
