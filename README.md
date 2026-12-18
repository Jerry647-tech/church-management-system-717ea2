# Steward

Steward is a church administration workspace for New Hope Community Church. This first release is an interactive demonstration, not a system for storing real member or financial information.

## Explore the demo

- **Dashboard (`/`):** Change the reporting month, switch the attendance chart between weekly and monthly, view giving and balances, open the church agenda, and export the selected overview.
- **Members (`/?view=members`):** Find people by name, ID, email, or department. Filter, page through the sample directory, open profiles, add or edit a record, and export the filtered list.
- **Attendance (`/?view=attendance`):** Choose a service, review check-ins, register a sample member or visitor, and see how the demo handles repeated check-ins.
- **Workspace tools:** Search people and events (`Ctrl+K` or `⌘K`), review sample notifications, preview a logo, and switch between light and dark appearance.

The dashboard uses a fictional December 18, 2026 snapshot. The directory and attendance logs show excerpts, not every record represented in the dashboard totals. Edits reset on reload. No credentials are needed, no messages are sent, and no records are saved to a backend.

## Local development

The stack uses React, Vite, TypeScript, Tailwind CSS, TanStack Start, and the Netlify Vite adapter. Use Node.js 24 and pnpm 10.

```bash
pnpm install
pnpm dev
```

Vite serves the workspace on port 3000. Use `pnpm test` for unit coverage and `pnpm build` followed by `pnpm test:browser` for the Playwright suite. The browser suite requires Chromium; install it with `pnpm exec playwright install chromium` if it is not already available.

## Netlify deployment

Link the repository to a Netlify project. The included `netlify.toml` sets the build command, production Node.js version, and publish directory. The TanStack adapter packages the application for Netlify. This milestone does not require environment variables, database initialization, Identity, or any third-party account.

See `PLAN.md` for secure app login and PostgreSQL persistence, finance and events workflows, messaging-provider prerequisites, and reporting. Complete that work and the production acceptance checks before onboarding a congregation.
