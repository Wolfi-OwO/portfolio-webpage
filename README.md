<p align="center"><img src=".github/brand/cover.png" alt="portfolio-webpage" width="100%"></p>

<div align="center">

# <img src=".github/brand/icon.svg" width="32" height="32" alt=""> Woofi Developments — Portfolio Website

My personal developer portfolio: projects, skills, background, and a live status page for monitoring uptime.

[![Project Linting](https://github.com/Wolfi-OwO/portfolio-webpage/actions/workflows/linting.yml/badge.svg)](https://github.com/Wolfi-OwO/portfolio-webpage/actions/workflows/linting.yml)
[![CI](https://github.com/Wolfi-OwO/portfolio-webpage/actions/workflows/ci.yml/badge.svg)](https://github.com/Wolfi-OwO/portfolio-webpage/actions/workflows/ci.yml)
[![Container scan (Trivy)](https://github.com/Wolfi-OwO/portfolio-webpage/actions/workflows/container-scan.yml/badge.svg)](https://github.com/Wolfi-OwO/portfolio-webpage/actions/workflows/container-scan.yml)
[![Release](https://img.shields.io/github/v/release/Wolfi-OwO/portfolio-webpage?label=release&color=blue)](https://github.com/Wolfi-OwO/portfolio-webpage/releases/latest)
[![Security](https://github.com/Wolfi-OwO/portfolio-webpage/actions/workflows/security.yml/badge.svg)](https://github.com/Wolfi-OwO/portfolio-webpage/actions/workflows/security.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
![Repo visitors](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/Wolfi-OwO/Wolfi-OwO/main/traffic/badges/portfolio-webpage.json)

[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)
[![Open issues](https://img.shields.io/github/issues/Wolfi-OwO/portfolio-webpage)](https://github.com/Wolfi-OwO/portfolio-webpage/issues)
[![Last commit](https://img.shields.io/github/last-commit/Wolfi-OwO/portfolio-webpage)](https://github.com/Wolfi-OwO/portfolio-webpage/commits/main)

Live at [woofi-developments.at](https://woofi-developments.at) — status at [status.woofi-developments.at](https://status.woofi-developments.at)

![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38bdf8?logo=tailwindcss&logoColor=white)
![Node](https://img.shields.io/badge/Node-%E2%89%A522-339933?logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-single_image-2496ED?logo=docker&logoColor=white)

![A walkthrough of the site: profile card and activity heatmap, projects, services, contact, and the status page](organizational/screenshots/demo.gif)

<sub>A 30-second walkthrough of the live site. The same clip at full resolution (1440×900, 30 fps): <a href="organizational/screenshots/demo.mp4">MP4</a> · <a href="organizational/screenshots/demo.webm">WebM</a></sub>

</div>

## Features

### Home

![Homepage — profile card with a live status line, and what I build](organizational/screenshots/homepage.png)

- A profile card that doubles as a service card: it reads the same `/api/status` the status page uses, so the hero reports this site's own live uptime instead of hand-written stats.
- Social links for GitHub and email.

### Career

![Career timeline — work and education blocks drawn from real start/end dates](organizational/screenshots/career.png)

- A timeline of work and education blocks on the homepage, drawn from `startDate`/`endDate` on each entry rather than a hand-maintained "current" flag — which block reads as ongoing is decided by today's date.
- Backed by the same `/api/availability` collection that drives the availability badge next to it, filtered to the career track (`?track=career`); admin-only inline add/edit/delete.

### Projects

![Projects — showcase backed by a small CRUD API](organizational/screenshots/projects.png)

- Bilingual (EN/DE) UI with light/dark/system theme switching.
- Project showcase backed by a CRUD API — title, description, repo/live-demo links, color-coded technology tags.
- Admin-only inline editing: sign in and add/edit/delete projects directly from the page.

### Services

![Services — what I offer, by category, with pricing](organizational/screenshots/services.png)

- What I offer, grouped into web/mobile/desktop/other, each with its deliverables, starting price and hourly rate.
- Backed by its own CRUD API (`/api/services`); admin-only inline add/edit/delete, same pattern as Projects.

### Live Status Page

![Status page — live uptime tracking for monitored services](organizational/screenshots/status.png)

- Checks run 24/7 in a separate Azure Function (Timer trigger, once a minute) that writes each result to MongoDB; this web app only _reads_ that history. MongoDB keeps a rolling 90-day window — the 24h/7d/30d figures below live entirely inside it — but up/down and response time are also copied into Metrion, a second, self-hosted system of mine with no fixed deletion date, so the availability history survives past 90 days there.
- Per monitor, the checker either sends a plain HTTP ping (this site's own domains, now on the VPS) or reads the app's state straight from the Azure control plane — never over HTTP — for whatever still runs as an Azure Container App, because a request would wake a scale-to-zero app.
- A scale-to-zero app that's idle shows as **Idle**, not Down — it's healthy and available on demand, so it doesn't dent uptime.
- Public, Discord-style status page served on its own `status.` subdomain from a separate, minimal Vite bundle — visiting it doesn't download the whole app just to show uptime.
- Per-monitor 24h / 7d / 30d uptime percentages and a scrolling history bar.

### Incidents

![Incidents — a day-grouped history of past outages per monitor](organizational/screenshots/incidents.png)

- A dedicated `/incidents` page on the status bundle, listing every recorded incident across all monitors, newest first and grouped by day — drawing on the same combined MongoDB + Metrion history as the status page, so an incident older than MongoDB's 90-day window still shows up.

### Case studies

![Case studies — what was built, the decisions behind it and what came out of it](organizational/screenshots/case-studies.png)

- A page per project with the problem, the decisions and the result, prerendered on the server so it can be read and indexed without running the client.

### Contact

![Contact page — email and GitHub](organizational/screenshots/contact.png)

- One card per channel: email and GitHub, plus response time and availability at a glance.

## Why it is built this way

- The status checker is decoupled from the reader: a separate Azure Function writes every check, and this app only reads the history it produces — so a checker crash or slowdown never blocks the site.
- Whatever still lives as an Azure Container App is checked from the control plane, never over HTTP, because a request would wake a scale-to-zero app and defeat the reason it's checked that way.
- Idle is not Down for a scale-to-zero app — it's healthy and available on demand, so idle time doesn't count against uptime.
- The status page ships as its own bundle on the `status.` subdomain, so visiting it never costs downloading the full portfolio app.

## Tech stack

The website is built using the following technologies:

- React (JavaScript) for the frontend, built with Vite and styled with Tailwind CSS
- Node.js / Express for the backend API, MongoDB (Mongoose) for storage
- Deployed on a Contabo VPS behind Caddy, as blue-green Docker Compose containers (`web-blue` / `web-green`) — Caddy terminates TLS and reverse-proxies to whichever slot is currently live
- The uptime-check job still runs as a separate Azure Function App

## Getting started

To run the website locally, follow these steps:

1. Clone the repository:

   ```bash
   git clone https://github.com/Wolfi-OwO/portfolio-webpage.git
   cd portfolio-webpage
   ```

2. Install dependencies (one install covers the server and the client):

   ```bash
   npm install
   ```

3. Start the mongo database (docker):

   ```bash
   docker run -d -p 27017:27017 --name portfolio-mongo mongo
   ```

4. Build the client application:

   ```bash
   npm run build
   ```

5. Start the server (from the repository root):

   ```bash
   npm start
   ```

In order to test the backend, you can run the tests using (from the repository root):

1. Start the mongo database (docker):

   ```bash
   docker run -d -p 50000:27017 --name portfolio-mongo-test mongo
   ```

2. Run the tests:

   ```bash
   npm test
   ```

## Project structure

`application/` is the backend with the React frontend in `application/client/`; both are npm workspaces of the repository root and are built into one image. `jobs/` holds the Azure Functions that run on a timer.

```txt
├── application           Express API (src/, tests/) and API.md
│   └── client            React frontend (Vite, Tailwind, react-intl)
├── jobs                  Azure Functions, with their own lockfile
├── infrastructure        Dockerfile, compose files, Caddyfile, autoscaler, stress and deploy scripts
├── e2e                   Playwright phone tests
├── prototype             clickable React prototype
├── organizational        use cases, screenshots, wireframes, mockups, version scripts
└── package.json          workspace root and the version of record
```

**Why `jobs/` is not in the workspace.** The server and the client share one install and one lockfile. `jobs` is deliberately left out: the Azure Functions deploy zips that folder _including its `node_modules`_, and a hoisted workspace install would hand Azure a package with no dependencies in it. So it keeps its own lockfile and is installed on its own (`npm ci --prefix jobs`).

**How `jobs/` actually deploys today.** The web app (server and client) moved to the Contabo VPS and runs there as blue-green Docker Compose containers behind Caddy. `jobs/` did not move with it — it still deploys as a native Azure Function App (`woofi-monitor-checker`, `functionapp,linux`, zip deploy), separate from any container image. `docker-compose.prod.yaml` on the VPS carries a matching `jobs` service, but it is disabled (`profiles: ['jobs']`) because no `portfolio-jobs` image has ever been pushed to the registry — it starts the moment one exists and that key is removed. Each check the Function performs is either a plain HTTP ping (for anything that has moved off Azure, like this site itself) or a read of the Azure control plane (for anything still running as a Container App) — see `resolveCheckMode` in `jobs/src/functions/checkMonitors.js`.

## API reference

The HTTP API is RESTful (HATEOAS `_links` on every JSON response, correct verbs and status codes, `HEAD`/`OPTIONS` on every route) with JWT-based `Bearer` authorization for writes and admin routes. Most reads are public — `/api/projects`, `/api/technologies`, `/api/services`, `/api/availability`, `/api/activity`, `/api/status` and `/api/secret/voucher` (with the right token) — while `/api/monitors` and every create/update/delete route require an admin token. Full endpoint-by-endpoint documentation, with real example requests and responses, lives in [application/API.md](application/API.md).

## Documentation

- [organizational/use-cases](organizational/use-cases/overview.md) — who does what with the site
- [application/API.md](application/API.md) — full HTTP API reference (every endpoint, request/response shape, and example)
- [CONTRIBUTING.md](CONTRIBUTING.md) — development workflow and PR conventions
- [SECURITY.md](SECURITY.md) — security model and how to report a vulnerability

## License

Released under the **MIT License** — see [LICENSE](./LICENSE).

The commissioned artwork in `application/client/public/wolfi-*` is **not** covered by the MIT License. It is copyright of its artist and is used here with permission; copying, modifying or redistributing it needs the artist's own consent. See the notice at the end of [LICENSE](./LICENSE).
