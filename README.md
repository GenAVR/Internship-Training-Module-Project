# PFRBI E-Learning (Wireframe)

Internal training portal skeleton for **Pacific Royal Business Inc.** — Marketing & Shipping department.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## What's included

- **Login / Register** — real form fields, submit goes straight to dashboard (no auth or persistence)
- **Side nav** — Home (Courses), Rankings, About, Settings
- **Courses → Module path** — Codedex-style connected steps with locked / unlocked / completed states
- **Basic Spreadsheet Skills** — sample course with custom editable grid and `SUM` / `AVERAGE` formulas
- **Quizzes** — occasional gate before completing select modules
- **Rankings** — empty-state leaderboard table layout

## Wireframe notes

- Progress and session reset on page refresh
- Orange banner on pages flags skeleton / no-backend behavior
- Other courses show module paths but only Spreadsheet Skills has full lesson + workspace content
