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

Start the **backend** first (the contact form talks to it):

```bash
cd backend
./mvnw spring-boot:run          # Windows: mvnw.cmd spring-boot:run
```

- Runs on <http://localhost:8080> using the `dev` profile (in-memory H2).
- H2 console: <http://localhost:8080/h2-console>
  (JDBC URL `jdbc:h2:mem:portfolio`, user `sa`, empty password).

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

| Variable              | Default                 | Purpose                        |
| --------------------- | ----------------------- | ------------------------------ |
| `NEXT_PUBLIC_API_URL` | `http://localhost:8080` | Base URL of the backend API.   |

### Backend (environment variables)

Email notifications are **optional** — without them the app still runs and just
skips sending. To enable them, set:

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

## Contact API

`POST /api/contact`

```json
{ "name": "Ada", "email": "ada@example.com", "message": "Hello!" }
```

- `201 Created` → `{ "id": 1, "status": "received" }`
- `400 Bad Request` with `fieldErrors` on validation failure.
- Spam (honeypot filled, too many links, blocklisted terms) is stored with
  `spam=true` and no email is sent.

`GET /api/contact` lists stored messages (intended for local inspection; add auth
before exposing publicly).

## Build

```bash
cd frontend && npm run build
cd backend  && ./mvnw clean package
```
