# Monolith to Micro Frontends

A step-by-step demonstration of decomposing a monolithic frontend into independently deployable micro frontends,
comparing different composition strategies: independent SPAs with nginx routing vs runtime embedding via import maps.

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

| Step | Description                                                                                          | Status |
| ---- | ---------------------------------------------------------------------------------------------------- | ------ |
| 1    | **Monolith** — All modules in a single Quasar (Vue 3 + Vite) application                             | Done   |
| 2    | **Extract shared module** — Pull shared types, user context, and design tokens into a common package | Done   |
| 3    | **First remote: News (SPA)** — Extract News into an independent SPA with its own layout and router   | Done   |
| 4    | **Second remote: Time Tracking (Import Maps)** — Embed Time Tracking via browser-native import maps  | Done   |
| 5    | **Production deployment** — Docker Compose with nginx reverse proxy routing by path prefix           | Done   |

## Tech Stack

- **Vue 3** — Composition API
- **Quasar** — UI component framework
- **Vite** — Build tool (+ library mode for import maps remotes)
- **Import Maps** — Browser-native module resolution for runtime composition
- **Yarn Workspaces** — Monorepo package management
- **Docker Compose** — Multi-container production deployment
- **Nginx** — Reverse proxy for path-based routing to independent SPAs

## Getting Started

### Development

```bash
# Prerequisites: Node.js >= 22

# Install all workspace dependencies
yarn install

# Start the host (orchestrator) — Dashboard, Directory
yarn dev:host
# → http://localhost:9000

# Start the news remote — News List, News Detail
yarn dev:news
# → http://localhost:9001/news

# Start the time tracking remote (with HMR)
yarn dev:time
# → http://localhost:9002 (serves src/main.js via Vite dev server)
```

### Production

```bash
# Prerequisites: Docker

# Build and start all micro frontends behind nginx
docker compose up -d
# → http://localhost:8080
```

Each micro frontend is built in its own multi-stage Docker container (Node.js build → nginx serve). A reverse proxy
routes requests by path prefix: `/` → orchestrator, `/news/` → remote-news, `/time/` → remote-time.

**Two composition strategies in action:**

- **News** uses cross-app `<a href>` links between independent SPAs (full page reload, own layout)
- **Time Tracking** loads at runtime inside the host's shell via `import('remote-time')` resolved by the browser's import map (seamless, shared layout)

## Project Structure

```
micro-frontend/
  docker-compose.yml           # Production: builds and runs all containers
  nginx/
    default.conf               # Reverse proxy routing by path prefix
  common/                      # @acme/common — shared kernel
    src/
      employees.js             # Employee data model and helpers
      currentUser.js           # Current user context
      formatDate.js            # Date formatting utilities
      navigation.js            # Shared sidebar navigation config
      portal.css               # CSS design tokens and shared styles
      index.js                 # Barrel export
  orchestrator/                # Host/shell application (Quasar, port 9000)
    Dockerfile                 # Multi-stage build → nginx
    index.html                 # Import map: "remote-time" → localhost:9002
    src/
      components/              # NavigationLink (local/external link logic)
      css/                     # Imports common/portal.css
      data/                    # Mock data (news for dashboard, time entries for dashboard)
      layouts/                 # App shell layout (sidebar, header)
      pages/                   # Dashboard, RemoteTimeHost, Directory
      router/                  # Route definitions (/, /time, /directory)
  remote-news/                 # News SPA — independent app (Vite + Vue, port 9001)
    Dockerfile                 # Multi-stage build → nginx (served at /news/)
    src/
      components/              # NavigationLink (local/external link logic)
      data/                    # News mock data
      pages/                   # News List, News Detail
      App.vue                  # App shell (matching orchestrator look)
      main.js                  # Vue + Quasar + Router setup (base: /news)
  remote-time/                 # Time Tracking — import maps remote (Vite library, port 9002)
    Dockerfile                 # Multi-stage build → nginx (served at /time/)
    src/
      data/                    # Time entry mock data (independent from host)
      main.js                  # mount(el) / unmount() lifecycle entry point
      TimeTrackingPage.vue     # Time tracking UI (renders inside host's layout)
```

## License

MIT
