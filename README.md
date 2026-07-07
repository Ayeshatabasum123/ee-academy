# EE Academy — Online Tuition Homepage

A React + Tailwind CSS recreation of the EE Academy dashboard homepage.

## Quick start

```bash
npm install
npm run dev
```

Then open the local URL printed in the terminal (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Stack

- React 19 + Vite
- Tailwind CSS v4 (via @tailwindcss/vite plugin)
- lucide-react for icons

## Structure

- `src/EEAcademyHome.jsx` — the full homepage component (navbar, hero, quick access, learning cards)
- `src/App.jsx` — renders `EEAcademyHome`
- `src/index.css` — Tailwind import
