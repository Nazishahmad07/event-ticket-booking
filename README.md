# Evently — Event Ticket Booking System

A full-stack event ticket booking application built for the Incubyte TDD Kata using Node.js, Express, MongoDB, React and Tailwind CSS.

## Features

- JWT-based registration and login with hashed passwords.
- Role-based authorization (`user` and `admin`). Public registration always creates a regular user; promote the first administrator manually in a trusted database console.
- Upcoming event listing and search by name, venue, category, date range and ticket price.
- Admin event creation, update, deletion and seat inventory additions.
- Ticket booking with integer/availability/date validation and stored booking-time price.
- Booking history and owner-only cancellation before event start, restoring seats.
- MongoDB transactions protect seat decrement and booking creation / cancellation consistency. Use MongoDB Atlas or a replica set; standalone MongoDB deployments do not support multi-document transactions.
- Jest/Supertest tests and GitHub Actions CI workflow.

## Requirements

- Node.js 20 or newer and npm.
- MongoDB Atlas cluster (recommended) or a MongoDB replica set.

## Setup

1. Clone or extract this repository.
2. Backend:

   ```bash
   cd backend
   npm install
   cp .env.example .env
   ```

   Set `MONGODB_URI`, a long random `JWT_SECRET`, `CLIENT_URL=http://localhost:5173`, and optionally `PORT=5000` in `backend/.env`.
3. Frontend (in a second terminal):

   ```bash
   cd frontend
   npm install
   cp .env.example .env
   ```

4. Start backend: from `backend`, run `npm run dev`.
5. Start frontend: from `frontend`, run `npm run dev` and open http://localhost:5173.

## MongoDB Atlas setup

Create a free cluster, database user, and allow-list your current IP under Network Access. Copy the Node.js driver connection string into `MONGODB_URI`. Replace the username, password and database name. URL-encode special characters in the database password. Never commit `.env` or share credentials.

## First admin user

For safety, public registration does not accept a `role` field. Register a normal account, then promote it through the Atlas Data Explorer after verifying the account email. In the `users` collection, change that user's `role` from `user` to `admin`. Do this only for your own trusted account. The admin dashboard is available at `/admin`.

## API overview

All endpoints are prefixed with `/api`.

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/register` | Public | Register user |
| POST | `/auth/login` | Public | Login |
| GET | `/health` | Public | Health check |
| GET | `/events` | Authenticated | Upcoming events |
| GET | `/events/search` | Authenticated | Search/filter events |
| POST | `/events` | Admin | Create event |
| PUT | `/events/:id` | Admin | Update event |
| DELETE | `/events/:id` | Admin | Delete event |
| POST | `/events/:id/book` | Authenticated | Book tickets (`{ "tickets": 2 }`) |
| POST | `/events/:id/add-seats` | Admin | Add seats (`{ "seats": 50 }`) |
| GET | `/bookings/me` | Authenticated | Current user's bookings |
| POST | `/bookings/:id/cancel` | Booking owner | Cancel booking |

Send `Authorization: Bearer <token>` for protected endpoints. Event date/time must be a valid future ISO-8601 date. Event category is one of `concert`, `conference`, `sports`, `theatre`, `other`.

## Tests

```bash
cd backend
npm install
npm test
npm run test:coverage
```

The initial suite covers auth input validation, duplicate registration handling, invalid ticket counts, health endpoint and unknown routes. Extend it with database-backed integration tests for booking concurrency, event search, admin authorization, cancellation ownership, cancellation timing and seat restoration before submission. Record the real test output in `TEST_REPORT.md`; do not claim tests passed until you run them.

## Development approach / TDD

Use Red-Green-Refactor for each behavior: add a failing test, implement the smallest passing change, refactor, rerun the suite. Commit these stages separately so the Git history demonstrates the process. This generated starter contains tests and implementation together; it does not fabricate a historical TDD commit sequence.

Suggested commit sequence:

1. `chore: initialize project structure`
2. `test: add failing authentication validation tests`
3. `feat: implement registration and login services`
4. `test: cover event creation and search rules`
5. `feat: implement event management endpoints`
6. `test: cover booking availability and cancellation rules`
7. `feat: implement transactional ticket booking`
8. `feat: build React event booking interface`
9. `ci: add backend tests and frontend build workflow`

For every commit that used AI assistance, add an accurate co-author trailer. Example (replace with the actual tool identity required by the assessment):

```text
Co-authored-by: ChatGPT <AI@users.noreply.github.com>
```

Do not add this trailer to commits where AI was not used.

## My AI Usage

This project was prepared with assistance from ChatGPT. AI assistance was used to plan the folder structure, scaffold portions of the Express and React application, propose API/service boundaries, and draft initial tests and documentation. The developer must review, run, debug, modify and understand all generated code before submission. Document the actual prompts, changes made after AI suggestions, bugs discovered, and what was learned. Do not claim AI-generated code was independently authored.

## Prompt history — mandatory assessment deliverable

The assessment requires complete, unedited AI chat histories for every session used on the assessment, saved in this root `prompts/` directory (or public share links). Export the complete ChatGPT conversations and place the original exports here. This archive is intentionally not fabricated by this project generator. Do not submit summaries in place of original conversation exports. Redact credentials, personal information and local paths as permitted by the assessment.

## Screenshots

Save screenshots of the running application in `screenshots/` and embed them in this README before submission. Screenshots are not pre-generated because they must show your actual running application and data.

## Test report

See `TEST_REPORT.md` and replace the pending status with the actual output from your machine/CI after running the test suite.

## Known follow-up work before final submission

- Expand integration tests against a MongoDB replica set, especially transaction rollback and concurrent booking attempts.
- Add edit-event UI and add-seats UI to the admin screen (the REST endpoints are present).
- Add robust inline booking quantity UI instead of the current simple browser prompt.
- Add pagination, structured logging, request validation schemas, accessibility review and production deployment configuration.
- Capture screenshots, add full original prompt exports and update the test report.
