# Atrio Frontend Conventions — Do / Do Not

**Ownership:** Ayesha owns the frontend repo (`AYESHAJAVED29/atrio-frontend`). Mohid owns the backend repo (`AilaArshad/atrio-backend`) and will not write frontend code. Frontend consumes the backend API only; it never edits backend code, database schemas, or API contracts directly.

The goal: frontend and backend must never mismatch. Most mismatches come from invented field names, invented endpoints, or untested integration — the rules below prevent exactly that.

## The contract rule (most important)

- **Backend API contract is the source of truth:** `docs/contracts/` in the backend repo.
- Before building any screen that calls the API, read the contract for that endpoint: exact URL, method, request field names, response shape, status codes, and error format.
- **Copy field names exactly.** Example from Sprint 1: registration sends `termsAccepted: true` — not `acceptedTerms`. One wrong field name breaks the feature.
- If an endpoint or field does not exist in the contract, **stop and ask Mohid**. Never invent an endpoint, field, or response shape, and never fake a success response in the UI.
- If the contract must change, it changes first in the backend repo, then frontend follows in a paired PR. Each side keeps its own S1 task number (frontend and backend tasks are numbered separately — e.g. registration form S1-10, registration API S1-11) and each PR links to the paired PR on the other side.

## API calls

- **Do** make every API call through the shared `apiFetch` helper in `src/services/api.js`. It already handles base URL, JSON, auth header, and error parsing.
- **Do not** call `fetch` directly from pages/components, and do not create a second API helper.
- **Do** read the base URL from `VITE_API_BASE_URL` in the app's own `.env` file (`apps/merchant-app/.env`, `apps/admin-app/.env`). Vite does not read a root-level frontend `.env`.
- **Do not** hardcode `localhost:5000` or any URL in components.
- Local ports: merchant app `5173`, backend `5000`. Backend CORS allows only `localhost:5173` and `localhost:5174` with credentials. Note the admin app has no fixed port configured yet — Vite gives it `5173` if run alone and `5174` if the merchant app is already running; either is allowed by CORS. Running a frontend on any other port will fail with "Failed to fetch".
- Errors from the backend always look like `{ "error": { "message": "...", "code": "..." } }`. Display `error.message` to the user; use `error.code` for logic if needed. Never show raw JSON or stack traces.

## Auth and tokens

- Login returns `{ user, accessToken, refreshToken, tokenType: "Bearer" }`. Store tokens only through the existing token helpers in `api.js`.
- Protected pages must use the existing `ProtectedRoute`; do not invent a second guard.
- Never log passwords or tokens to the console, never put them in URLs, and never commit them.
- Merchant, Store Staff, Vendor, Platform Support Staff, and Super Admin are different actors. Merchant screens go in `merchant-app`; Super Admin / Platform Support Staff screens go in `admin-app`. Never mix them.
- No Google sign-in button on admin/support screens (per RA-09–RA-11).

## Forms and validation

- Mirror backend validation in the UI for good UX (required fields, email format, password at least 10 characters, confirm-password match, terms checkbox), **but the backend is the final authority** — always show the backend's error message when it rejects something.
- Every form needs: empty-field messages, loading/disabled state while submitting, success navigation, and a visible error state. No silent failures.
- Match the Jira story's acceptance criteria exactly, including exact behaviour for error cases.
- No placeholder, dummy, or mock screens. If a feature is not ready, it does not ship in the PR.

## Structure and naming

- Pages in `src/pages/` (`RegisterPage.jsx` style: PascalCase + `Page`), reusable UI in `src/components/`, API code in `src/services/`, routing in `src/routes/`, layouts in `src/layouts/`, hooks in `src/hooks/`.
- One component per file; file name matches component name.
- Keep terminology identical to the proposal: merchant, storefront, Store Staff, Platform Support Staff, Cash on Delivery (COD). Do not rename concepts in the UI.
- Do not add new libraries, state managers, or CSS frameworks without team agreement. Current stack: React + Vite + React Router, JavaScript.
- Do not commit `dist/`, `node_modules/`, or `.env`. Only `.env.example` with names, no values.

## Branches, tickets, PRs

- No implementation without a ticket. Branch from `dev` only: `feature/S1-<task>-<short-description>`; bugs: `bug/<ticket>-<description>`, with its own Jira bug ticket linked to the feature ticket.
- PRs go into `dev` only, with 1 review. Never push directly to `dev`, `staging`, or `master`. `dev` → `staging` only at sprint completion; `staging` → `master` for release.
- PR title: `feat(S1-<n>): <summary>`. PR body: Jira ticket, what changed, how it was tested.
- One writer per branch/task. If backend work for the same task is in progress, coordinate the contract before coding against it.

## Testing before PR (non-negotiable)

1. Run backend and frontend locally together — a screen is not tested until it works against the real backend, not just renders.
2. Test the happy path **and** the error paths from the acceptance criteria (wrong password, duplicate email, empty fields, etc.).
3. Run `npm run lint` and `npm run build` from the frontend root — both must pass.
4. Only then open the PR and update Jira honestly. Never mark Done without working, tested, integrated code.

## Communication

- Frontend and backend branches/PRs each carry their own S1 task number and link to the paired PR on the other side, so paired work stays traceable.
- Blocked on a missing endpoint/field? Ask Mohid with the exact contract gap — do not work around it in the UI.
- Ambiguous requirement? Ask before assuming functionality.
- Secrets never in chat, code, commits, or screenshots. Free AI tools get test data only.
