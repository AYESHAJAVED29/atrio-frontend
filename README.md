# Atrio Frontend

![CI](https://img.shields.io/badge/CI-pending-lightgrey) ![Node](https://img.shields.io/badge/Node-20%20LTS-green) ![React](https://img.shields.io/badge/React-Vite-blue) ![Status](https://img.shields.io/badge/Sprint%201-in%20progress-orange)

Merchant and admin web applications for **Atrio**, an AI e-commerce store builder for non-technical Pakistani merchants. Sprint 1 delivers the foundation and Epic 2 (Registration & Authentication) screens.

## Tech Stack

React · Vite · JavaScript · ESLint · Prettier · Vitest · GitHub Actions

## Project Structure

```text
apps/
  merchant-app/   Merchant dashboard
  admin-app/      Platform admin (Super Admin / Platform Support Staff)
shared/           Types and utilities mirrored from the backend API contract
```

## Setup

```bash
npm install
cp .env.example .env   # set VITE_API_BASE_URL
npm run dev:merchant
npm run dev:admin
```

## Scripts

| Command                | Description          |
| ---------------------- | -------------------- |
| `npm run dev:merchant` | Run merchant app     |
| `npm run dev:admin`    | Run admin app        |
| `npm run build`        | Build both apps      |
| `npm run lint`         | Lint                 |
| `npm run format`       | Format with Prettier |
| `npm test`             | Run tests            |

## Branch Workflow

| Branch                           | Purpose                                   |
| -------------------------------- | ----------------------------------------- |
| `master`                         | Released, stable code                     |
| `staging`                        | Sprint-complete code awaiting release     |
| `dev`                            | Integration branch for the current sprint |
| `feature/<ticket>-<description>` | Feature work, branched from `dev`         |
| `bug/<ticket>-<description>`     | Bug fixes, branched from `dev`            |

- All feature/bug branches merge into `dev` via pull request (1 review required).
- `dev` merges into `staging` **only when the sprint is complete**.
- `staging` merges into `master` for release.
- No direct pushes to `master`, `staging`, or `dev`.

## Ticket Rules

- No implementation without a ticket. Every branch and pull request references its Jira ticket (AAECSB) / Sprint task ID (S1-n).
- A bug found during testing gets its own bug ticket, linked in Jira to the feature ticket it was found in.

## Team

| Member       | Role           |
| ------------ | -------------- |
| Mohid        | Backend owner  |
| Ayesha Javed | Frontend owner |
| Asma Ismail  | Contributor    |

## License

Private university project. License to be decided by the team; all rights reserved until then.
