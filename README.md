# 🚀 Applicant Tracking System (ATS)

A full-stack Applicant Tracking System (ATS) built as a modern pet project to manage job applications, candidates, and recruitment workflows.

The LTI ATS (Applicant Tracking System) is a modern, full-stack recruitment management platform designed to streamline the entire hiring process. This system enables organizations to efficiently manage candidates, track applications, organize interviews, and make data-driven hiring decisions.

## 🎯 Purpose

[](https://github.com/LIDR-academy/AI4Devs-LTI-extended/blob/main/README.md#-purpose)

The LTI ATS addresses critical challenges in modern recruitment by providing:

* **Centralized Candidate Management** : Comprehensive candidate profiles with education, work experience, and document storage
* **Structured Interview Processes** : Customizable interview flows with multiple stages and evaluation criteria
* **Application Tracking** : End-to-end visibility of candidate progress through hiring pipelines
* **Collaborative Decision Making** : Multi-stakeholder interview coordination and evaluation tools
* **Data-Driven Insights** : Analytics and reporting for recruitment process optimizatio

## 🧱 Tech Stack

### Frontend

* Next.js 16.2.2 (TypeScript 6.0.2)
* React 19.2.4 / React DOM 19.2.4
* Tailwind CSS 4.2.2 + @tailwindcss/postcss 4.2.2

### Backend

* Node.js 20.20.0
* Express.js 5.2.1
* Prisma ORM 6.19.3

### Database

* PostgreSQL 15 (Dockerized)

### DevOps & DX

* Docker 29.3.1
* Docker Compose v5.1.1
* npm 10.8.2

### Recommended Version Matrix

Use these versions to avoid compatibility issues:

| Layer | Technology | Version |
|---|---|---|
| Runtime | Node.js | 20.20.0 |
| Package Manager | npm | 10.8.2 |
| Frontend | Next.js | 16.2.2 |
| Frontend | React / React DOM | 19.2.4 / 19.2.4 |
| Frontend | Tailwind CSS | 4.2.2 |
| Frontend | @tailwindcss/postcss | 4.2.2 |
| Frontend | PostCSS / Autoprefixer | 8.5.8 / 10.4.27 |
| Backend | Express.js | 5.2.1 |
| Backend | Prisma / @prisma/client | 6.19.3 / 6.19.3 |
| Backend | TypeScript / ts-node | 6.0.2 / 10.9.2 |
| Database | PostgreSQL | 15 |
| Container | Docker / Docker Compose | 29.3.1 / v5.1.1 |

Quick checks:

```bash
node -v
npm -v
docker --version
docker compose version
```

Prisma compatibility note:

- This project currently uses Prisma 6.19.3.
- Prisma 7 introduces datasource configuration changes (for example, `url` handling) that are not compatible with this schema setup yet.
- Avoid upgrading Prisma to 7.x unless you also migrate configuration accordingly.

---

## 🏗️ Architecture

The ATS is built on **Domain-Driven Design (DDD)** principles with a **clean, layered architecture** that ensures separation of concerns, maintainability, and scalability.

### Layered Architecture

```
┌─────────────────────────────────────────────┐
│  Presentation Layer (Next.js, Tailwind CSS) │
│         User Interface & Components         │
└──────────────────┬──────────────────────────┘
                   │ REST API
┌──────────────────▼──────────────────────────┐
│   Application Layer (Express.js)            │
│  Controllers, Services, Business Logic      │
└──────────────────┬──────────────────────────┘
                   │ Prisma ORM
┌──────────────────▼──────────────────────────┐
│   Data Layer (PostgreSQL)                   │
│         Database & Persistence              │
└─────────────────────────────────────────────┘
```

### Key Principles

- **Domain-Driven Design**: Business logic is encapsulated in domain entities and services
- **Clean Architecture**: Clear separation between presentation, application, and data layers
- **Dependency Injection**: Services depend on abstractions, not concrete implementations
- **Repository Pattern**: Data access is abstracted through repositories
- **Single Responsibility**: Each layer has a specific, well-defined purpose

---

## 📂 Project Structure

```
root/
│
├── frontend/              # Next.js app
├── backend/               # Express API
├── prisma/                # Prisma schema & migrations
├── docker-compose.yml     # PostgreSQL container
├── .env
└── README.md
```

---

## 🐳 Docker Setup (PostgreSQL)

### docker-compose.yml

```yaml
services:
  postgres:
    image: postgres:15-alpine
    container_name: ats_postgres
    restart: always
    environment:
      POSTGRES_USER: ats_user
      POSTGRES_PASSWORD: ats_password
      POSTGRES_DB: ats_db
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/jesramgue/ATS-LTI-project.git
cd ATS-LTI-project
```

---

### 2. Start Database with Docker

```bash
docker compose up -d
```

This will start PostgreSQL on:

```
localhost:5432
```

---

### 3. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
DATABASE_URL="postgresql://ats_user:ats_password@localhost:5432/ats_db"
PORT=4000
```

Run Prisma:

```bash
npm run prisma:migrate:dev
npm run prisma:generate
```

Start backend:

```bash
npm run dev
```

---

### 4. Setup Frontend

```bash
cd frontend
npm install
npm run dev
```

---

### 5. Access the app

* Frontend: [http://localhost:3000](http://localhost:3000)
* Backend API: [http://localhost:4000](http://localhost:4000)

---

## 🛠️ Troubleshooting Setup

If any step fails during initialization, use these checks:

### Docker issues

```bash
docker --version
docker compose version
docker compose ps
```

If Docker is installed but not running on macOS:

```bash
open -a Docker
```

Wait until Docker Desktop is fully started, then retry:

```bash
docker compose up -d
```

If you get `docker-credential-desktop: executable file not found in $PATH`, add Docker Desktop binaries to your shell PATH:

```bash
export PATH="/Applications/Docker.app/Contents/Resources/bin:$PATH"
```

If image pulling times out, use mirror pull + tag fallback:

```bash
docker pull public.ecr.aws/docker/library/postgres:15-alpine
docker tag public.ecr.aws/docker/library/postgres:15-alpine postgres:15-alpine
docker compose up -d
```

### Prisma migrate fails (`P1001: Can't reach database server`)

Common cause: PostgreSQL container is not running yet.

```bash
docker compose ps
docker compose logs postgres
```

Start (or restart) database:

```bash
docker compose up -d
```

Then rerun:

```bash
cd backend
npm run prisma:migrate:dev
npm run prisma:generate
```

### Prisma scripts reference (backend)

Run these from `backend/`:

```bash
npm run prisma:generate        # Generate Prisma Client
npm run prisma:pull            # Introspect database schema into schema.prisma
npm run prisma:push            # Push Prisma schema changes to database (no migration files)
npm run prisma:format          # Format schema.prisma
npm run prisma:validate        # Validate Prisma schema
npm run prisma:studio          # Open Prisma Studio
npm run prisma:migrate:dev     # Create/apply migrations in development
npm run prisma:migrate:deploy  # Apply existing migrations in deployment
npm run prisma:migrate:reset   # Reset database and reapply migrations (destructive)
npm run prisma:migrate:status  # Show migration status
```

### Port already in use (5432)

If local PostgreSQL is already running, either stop it or change port mapping in `docker-compose.yml`:

```yaml
ports:
  - "5433:5432"
```

And update `DATABASE_URL` accordingly.

---

## 🧪 Testing

* Jest (unit tests)
* Supertest (API tests)
* Playwright (E2E)

---

## 🎯 Why Docker?

Using Docker for PostgreSQL allows:

* Consistent environment across machines
* Easy setup (no local DB installation)
* Isolation of dependencies
* Closer to real production environments

---

## 📄 License

This project is for educational purposes and personal development.

---

## 🙌 Contributions

Feel free to fork the project and improve it. Suggestions are always welcome.

---

## 💡 Author

Built as a full-stack learning project to simulate real-world engineering scenarios.
