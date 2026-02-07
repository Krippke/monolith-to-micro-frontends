# Monolith to Micro Frontends

A step-by-step demonstration of decomposing a monolithic frontend into independently deployable micro frontends using
Module Federation.

## About

This repository walks through the journey of taking a real-world internal company portal — built as a single monolithic
application — and incrementally extracting it into a micro frontend architecture. Each commit represents one step in the
transition, so you can follow along by browsing the git history.

## The Use Case

**Acme Portal** is an internal company hub with three domain modules:

- **News** — Company announcements and blog posts
- **Time Tracking** — Log hours, review weekly summaries
- **Employee Directory** — Search colleagues, view profiles

These modules share a common entity — the **Employee** — which makes this a natural candidate for micro frontends: each
module has a clear domain boundary, yet they all depend on a shared kernel.

A **Dashboard** ties everything together, pulling summary data from all three modules.

## The Journey

| Step | Description                                                                                                            | Status   |
|------|------------------------------------------------------------------------------------------------------------------------|----------|
| 1    | **Monolith** — All modules in a single Quasar (Vue 3 + Vite) application                                               | Done     |
| 2    | **Extract shared module** — Pull shared types, user context, and design tokens into a common package                   | Done     |
| 3    | **First remote: News** — Extract the News module into a standalone app exposed via Module Federation                   | Upcoming |
| 4    | **Second remote: Time Tracking** — Extract Time Tracking into its own remote                                           | Upcoming |
| 5    | **Third remote: Employee Directory** — Extract the Directory module                                                    | Upcoming |
| 6    | **Runtime integration** — Wire all remotes into the host shell with shared dependencies and cross-module communication | Upcoming |

## Tech Stack

- **Vue 3** — Composition API
- **Quasar** — UI component framework
- **Vite** — Build tool
- **Yarn Workspaces** — Monorepo package management
- **Module Federation** — Runtime module sharing (upcoming)

## Getting Started

```bash
# Prerequisites: Node.js >= 22

# Install all workspace dependencies
yarn install

# Start the dev server
cd orchestrator
yarn quasar dev
```

The app will open at `http://localhost:9000`.

## Project Structure

```
micro-frontend/
  package.json             # Yarn workspaces root
  common/                  # @acme/common — shared kernel
    src/
      employees.js         # Employee data model and helpers
      currentUser.js       # Current user context
      formatDate.js        # Date formatting utilities
      portal.css           # CSS design tokens and shared styles
      index.js             # Barrel export
  orchestrator/            # Host/shell application (Quasar)
    src/
      components/          # Shell UI components
      css/                 # Imports common/portal.css
      data/                # Module-specific data (news, time entries)
      layouts/             # App shell layout (sidebar, header)
      pages/               # Page components per module
      router/              # Route definitions
```

## License

MIT
