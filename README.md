# Kriti's portfolio

React + TypeScript + Vite + Tailwind CSS v4 + Motion + Lucide.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ (deploy to Vercel, Netlify or GitHub Pages)
```

## Where to edit
| File | What |
| --- | --- |
| `src/data/site.ts` | **Email** (`SITE.email`), social links, achievements, skills, "More from my workshop" |
| `src/data/projects.ts` | Featured projects + case studies (descriptions, stacks, demo links, screenshots) |
| `public/img/` | Screenshots (captured by running each repo locally) and your photo |
| `src/components/` | One file per section |

Case studies open at `#work-<slug>` (e.g. `#work-sundaybooth`) so they can be linked directly.
On a real host, the GitHub section loads your live repo list from the GitHub API and falls back to a saved snapshot.
