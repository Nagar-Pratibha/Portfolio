# Portfolio — "Digital Book"

A personal portfolio website styled as a digital book: a sidebar of **Chapters**
(About · Skills · Experience · Projects · Certifications · Resume · Contact) and a
main area that swaps chapters client-side with subtle transitions. The Contact
chapter is backed by a real Spring Boot API that stores messages, flags spam, and
emails the owner.

```
Portfolio Project/
├── frontend/   Next.js (App Router) + TypeScript + Tailwind v4 + Framer Motion
└── backend/    Spring Boot 4 + Java 21 + JPA (H2 dev / PostgreSQL prod) + Mail
```

## Prerequisites

- Node.js 20+ and npm
- Java 21

## Run it locally

Start the **backend** first (the contact form talks to it).

**1. (Optional) local settings.** Copy the template and fill in only what you need;
everything is optional in development:

```bash
cd backend
cp .env.example .env            # Windows PowerShell: Copy-Item .env.example .env
```

`backend/.env` is git-ignored — real credentials belong there (or in real
environment variables), never in `application.yml`.

**2. Start it from inside `backend/`:**

```bash
cd backend
./mvnw spring-boot:run          # Windows PowerShell: .\mvnw.cmd spring-boot:run
```

> **Run it from the `backend/` directory.** `.env` is resolved relative to the
> working directory; starting from elsewhere (e.g. `backend/mvnw` from the repo
> root, or an IDE with a different working directory) silently skips it.

What happens on startup (`dev` profile, the default):

1. A fresh **in-memory H2** database is created (data is lost on every restart).
2. **Flyway** applies the schema migrations in `src/main/resources/db/migration`
   (`V1`, `V2`, …).
3. Hibernate **validates** the entities against that schema and refuses to start
   on any mismatch.
4. The API listens on <http://localhost:8080>.

H2 console: <http://localhost:8080/h2-console> — JDBC URL
`jdbc:h2:mem:portfolio;MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE;DEFAULT_NULL_ORDERING=HIGH`,
user `sa`, empty password.

Then the **frontend**:

```bash
cd frontend
npm install                     # first time only
npm run dev
```

Open <http://localhost:3000>.

## Editing your content

- **All text** (name, title, bio, skills, experience, projects, certifications,
  resume summary) lives in one file: `frontend/src/content/portfolio.ts`.
- **Resume PDF**: replace `frontend/public/resume.pdf` with your real resume
  (the "Download Resume" button links to it).
- **Theme colors / fonts**: `frontend/src/app/globals.css` (`@theme` block).

## Configuration

### Frontend (`frontend/.env.local`)

| Variable              | Default                 | Purpose                                                        |
| --------------------- | ----------------------- | -------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8080` | Backend URL used by the browser (contact form). Inlined at build time. |

### Backend (`backend/.env` or environment variables)

Values are read from real environment variables first, then from the optional
git-ignored `backend/.env` (see `backend/.env.example`).

Email notifications are **optional** — without them the app still runs and just
skips sending. To enable them, set (for Gmail, `MAIL_PASSWORD` must be an
[App Password](https://support.google.com/accounts/answer/185833), not your
account password):

| Variable                     | Example                     | Purpose                          |
| ---------------------------- | --------------------------- | -------------------------------- |
| `MAIL_HOST`                  | `smtp.gmail.com`            | SMTP host (enables mail).        |
| `MAIL_PORT`                  | `587`                       | SMTP port.                       |
| `MAIL_USERNAME`              | `you@example.com`           | SMTP username.                   |
| `MAIL_PASSWORD`              | `app-password`              | SMTP password / app password.    |
| `MAIL_TO`                    | `pratibha.nagar@…`          | Where notifications are sent.    |
| `MAIL_FROM`                  | `you@example.com`           | From address (defaults to user). |
| `APP_CORS_ALLOWED_ORIGINS`   | `http://localhost:3000`     | Allowed frontend origin(s).      |

For **production** run with the `prod` profile (PostgreSQL):

```bash
DB_URL=jdbc:postgresql://host:5432/portfolio DB_USER=… DB_PASSWORD=… \
  java -jar backend/target/portfolio-api-0.0.1-SNAPSHOT.jar --spring.profiles.active=prod
```

| Variable      | Default                                     | Purpose                 |
| ------------- | ------------------------------------------- | ----------------------- |
| `DB_URL`      | `jdbc:postgresql://localhost:5432/portfolio` | PostgreSQL JDBC URL.   |
| `DB_USER`     | `portfolio`                                 | Database user.          |
| `DB_PASSWORD` | *(empty)*                                   | Database password.      |

On first start against an **empty** database, Flyway creates every table
automatically.

### Database migrations

The schema is owned by Flyway, not Hibernate. To change it, **add** a new file
such as `db/migration/V2__describe_change.sql` — never edit a migration that has
already run against a real database (Flyway checksums them and will refuse to
start).

## Contact API

`POST /api/contact`

```json
{ "name": "Ada", "email": "ada@example.com", "message": "Hello!" }
```

- `201 Created` → `{ "id": 1, "status": "received" }`
- `400 Bad Request` with `fieldErrors` on validation failure.
- Spam (honeypot filled, too many links, blocklisted terms) is stored with
  `spam=true` and no email is sent.

Stored messages are **not** publicly listable (`GET /api/contact` returns `405`);
an authenticated admin view is planned.

## Build

```bash
cd frontend && npm run build
cd backend  && ./mvnw clean package
```
