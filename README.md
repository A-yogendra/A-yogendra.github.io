# a-yogendra.github.io

My personal portfolio: **[a-yogendra.github.io](https://a-yogendra.github.io)**

The design borrows the visual language of my face-detection research: as you scroll, the page "detects" my work with bounding boxes and confidence labels, and the hero lists every detection with its real, measured on-screen position.

## Stack

- React 19 + TypeScript, built with Vite
- Tailwind CSS v4 (design tokens in `src/index.css`)
- Motion for the box lock-on animations (respects `prefers-reduced-motion`)
- Self-hosted variable fonts: Bricolage Grotesque, Geist, JetBrains Mono
- Deployed to GitHub Pages from the `gh-pages` branch (`npm run deploy`)

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run deploy   # build and publish to GitHub Pages
```

## Structure

```
src/
├── data.ts                 # all content: profile, projects, research, skills, education
├── App.tsx                 # page sections
└── components/
    ├── Detect.tsx          # the bounding-box component
    ├── Visuals.tsx         # code-drawn project visuals
    ├── Crowd.tsx           # research section: crowd face counting
    └── Icons.tsx
```

To update the content, edit `src/data.ts`.
