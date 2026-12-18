# Beylon Technologies Website — Agent Instructions

- **Stack**: Vite + React 19 + TypeScript + Tailwind CSS v4 + `shadcn/ui` (`style: ui-sdk-lyra`, `base: ui-sdk`) + `@ui-sdk/react` + `@ui-sdk/core`.
- **UI SDK docs**: Before editing or adding `@ui-sdk/react` primitives, read `node_modules/@ui-sdk/react/docs/llms.txt` and the specific component markdown in `node_modules/@ui-sdk/react/docs/components/<name>.md`.
- **Skills**: Project skills live in `.agents/skills/` (`shadcn`, `ui-sdk`, `vercel-react-best-practices`, `web-design-guidelines`).
- **MCP Server**: Configured in `.mcp.json` (`npx shadcn@latest mcp`) for querying shadcn registries and audit checklists.
- **Checks**: Always verify with `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, and `bash ci/run_local.sh`.
