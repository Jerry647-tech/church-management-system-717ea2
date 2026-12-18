# Steward workspace

- `src/routes/` contains the TanStack Start route and document metadata. The `view` search parameter selects the member directory or attendance log and keeps those views shareable.
- `src/components/Workspace.tsx` owns the workspace shell, session-only UI state, and modal interactions. Dashboard, membership, and attendance screens live alongside it in `src/components/`.
- `src/lib/demo.ts` owns all demonstration records and reporting snapshots. `src/lib/workspace.ts` contains pure calculations, matching, duplicate detection, and CSV serialization, plus the browser download helper.
- `src/styles.css` defines the navy-and-gold theme and responsive layout. Shared visual controls are in `src/components/ui.tsx`. The church mark and architectural banner artwork are SVGs in `public/`.
- Use typed props, semantic controls, accessible tables, and labelled form fields. Keep browser APIs in event handlers or effects because the initial workspace renders on the server. Do not add local record persistence or put provider credentials in client code.
- Use Node.js 24 and the pnpm lockfile. `pnpm test` runs the Vitest suite. Run `pnpm build` before `pnpm test:browser` or `pnpm typecheck`; TanStack generates the route tree during Vite startup/build.
- Continue from `PLAN.md`. Keep sample and live records separate, and protect backend queries and downloads before using real congregation information.
