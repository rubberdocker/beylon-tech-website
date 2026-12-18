# Beylon Technologies Website

Single-page React website for **Beylon Technologies** (*Environmental Intelligence at the Edge*, Bengaluru, India).

## Stack

- **Frontend**: React 19, TypeScript, Vite 8, Tailwind CSS v4
- **Component & Behavior Layer**: `shadcn/ui` (`--base ui-sdk --preset lyra`) on `@ui-sdk/react` & `@ui-sdk/core`, Phosphor Icons (`@phosphor-icons/react`), self-hosted Fontsource fonts (`Space Grotesk`, `JetBrains Mono`, `Jost`)
- **Agent / MCP Integration**:
  - `.mcp.json` configures the official `shadcn` MCP server (`npx shadcn@latest mcp`)
  - `.agents/skills/` installs `shadcn`, `ui-sdk`, `vercel-react-best-practices`, and `web-design-guidelines`
  - `src/lib/agent-bridge.ts` registers WebMCP tools (`createAgent` + `registerTools` from `@ui-sdk/react/agent`) with `data-agent-confirm` gating on form submission

## Configuration

All product details, preview/live Web3Forms settings, analytics IDs, contact emails, and legal metadata live in `src/data/site-config.ts`.

## Commands

```sh
npm run dev         # Start Vite dev server
npm run typecheck   # TypeScript check (tsconfig.app.json)
npm run lint        # ESLint check
npm test            # Vitest + UI SDK agent bridge tests
npm run build       # Production build to dist/
bash ci/run_local.sh # Full local CI: typecheck, lint, Vitest, Vite build, static checks, Playwright tests
```

## GitHub Pages Deployment

Workflow: `.github/workflows/site.yml`
1. Runs JS checks (`typecheck`, `lint`, `test`, `build`), static checks (`ci/check_site.py`), and Playwright browser checks (`tests/test_site.py`) across phone, laptop, and 4K viewports.
2. Publishes `dist/` (including `public/CNAME` -> `beylontech.com`, `.nojekyll`, `robots.txt`, and `.well-known/`) to GitHub Pages on pushes to `main`.

> **GitHub repository setup**: Ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions** before pushing to `main`.
