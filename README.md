# Monolith to Micro Frontends

A step-by-step demonstration of decomposing a monolithic frontend into independently deployable micro frontends using
an nginx reverse proxy for path-based routing.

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

| Step | Description                                                                                              | Status   |
|------|----------------------------------------------------------------------------------------------------------|----------|
| 1    | **Monolith** — All modules in a single Quasar (Vue 3 + Vite) application                                 | Done     |
| 2    | **Extract shared module** — Pull shared types, user context, and design tokens into a common package     | Done     |
| 3    | **First remote: News** — Extract News into an independent SPA with cross-app navigation                  | Done     |
| 4    | **Second remote: Time Tracking** — Extract Time Tracking into its own remote                             | Upcoming |
| 5    | **Third remote: Employee Directory** — Extract the Directory module                                      | Upcoming |
| 6    | **Production deployment** — Nginx reverse proxy routing by path prefix                                   | Upcoming |

## Tech Stack

- **Vue 3** — Composition API
- **Quasar** — UI component framework
- **Vite** — Build tool
- **Yarn Workspaces** — Monorepo package management
- **Nginx** — Reverse proxy for path-based routing to independent SPAs (upcoming)

## Getting Started

```bash
# Prerequisites: Node.js >= 22

# Install all workspace dependencies
yarn install

# Start the host (orchestrator) — Dashboard, Time Tracking, Directory
yarn dev:host
# → http://localhost:9000

# Start the news remote — News List, News Detail
yarn dev:news
# → http://localhost:9001/news
```

Cross-app navigation works via `<a href>` links between the two dev servers.

## Project Structure

```
micro-frontend/
  package.json             # Yarn workspaces root (dev:host, dev:news)
  common/                  # @acme/common — shared kernel
    src/
      employees.js         # Employee data model and helpers
      currentUser.js       # Current user context
      formatDate.js        # Date formatting utilities
      navigation.js        # Shared sidebar navigation config
      portal.css           # CSS design tokens and shared styles
      index.js             # Barrel export
  orchestrator/            # Host/shell application (Quasar, port 9000)
    src/
      components/          # NavigationLink (local/external link logic)
      css/                 # Imports common/portal.css
      data/                # Module-specific mock data (news, time entries)
      layouts/             # App shell layout (sidebar, header)
      pages/               # Dashboard, Time Tracking, Directory
      router/              # Route definitions (/, /time, /directory)
  remote-news/             # News SPA (Vite + Vue + Quasar, port 9001)
    src/
      components/          # NavigationLink (local/external link logic)
      data/                # News mock data
      pages/               # News List, News Detail
      App.vue              # App shell (matching orchestrator look)
      main.js              # Vue + Quasar + Router setup (base: /news)
```

## License

MIT
