# Premium E-Commerce Website & Admin Dashboard

Welcome to the Premium E-Commerce Website & Admin Dashboard repository. This project is a complete full-stack solution including a customer-facing frontend, an administrative dashboard, and a robust REST API backend powered by Node.js, Express, and PostgreSQL/MySQL.

## Project Structure

```
ecommerce-project/
│
├── frontend/                         # Customer website (React + Vite)
│   ├── public/                       # Static public assets
│   └── src/
│       ├── components/               # UI components with premium styles
│       ├── pages/                    # Frontend page routings
│       ├── services/                 # Axios-based api callers
│       ├── store/                    # Frontend state stores (Zustand)
│       └── App.jsx                   # Main application entry and router
│
├── admin/                            # Admin dashboard (React + Vite)
│   └── src/
│       ├── pages/                    # Administrative dashboard pages
│       ├── components/               # Admin specific dashboard layouts
│       ├── services/                 # API service handlers
│       └── App.jsx                   # Admin routing entry point
│
├── backend/                          # REST API (Node.js + Express)
│   └── src/
│       ├── controllers/              # Request handlers
│       ├── models/                   # Database schemas and models
│       ├── routes/                   # Routing declarations
│       ├── middleware/               # Auth, role check, validation, rate limit middlewares
│       ├── services/                 # Business logic, email, payment integrations
│       ├── validators/               # Input schemas
│       ├── config/                   # App configs and DB connection
│       └── server.js                 # API server entrypoint
│
├── database/                         # Database scripts
│   ├── migrations/                   # Schema migration history
│   ├── seeders/                      # Initial database dummy seeders
│   └── schema.sql                    # Main relational schema definition
│
├── uploads/                          # Stored media uploads
│   ├── products/
│   └── users/
│
├── docs/                             # Documentation resources
│   ├── API.md                        # API endpoint catalog
│   ├── DATABASE.md                   # Database table structure overview
│   └── ERD.md                        # Entity Relationship Diagram (Mermaid)
│
├── .env                              # Environment variable keys
├── docker-compose.yml                # Docker local orchestration script
└── README.md                         # Project read-me file (this file)
```

## Quick Start (Local Setup)

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Docker (Optional, for database/backend container orchestration)

### 1. Database Setup
1. Setup a PostgreSQL/MySQL database instance.
2. Load the initial schema structure from `database/schema.sql`:
   ```bash
   psql -U postgres -d ecommerce_db -f database/schema.sql
   ```
3. To spin up the database and services automatically via Docker, run:
   ```bash
   docker-compose up -d
   ```

### 2. Backend Setup
1. Change directory to backend:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure your local variables:
   - Copy `.env.example` in the root to `.env` inside `backend/` (or use the root `.env` configured for localhost).
4. Run the development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Customer Website Setup
1. Change directory to frontend:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```

### 4. Admin Dashboard Setup
1. Change directory to admin:
   ```bash
   cd ../admin
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the admin dev server:
   ```bash
   npm run dev
   ```

---

## Design and Technology Highlights

- **Aesthetics**: Premium Vanilla CSS layout, glassmorphism UI elements, dark/light curated themes, and responsive design systems.
- **State Management**: Scalable client stores leveraging Zustand.
- **RESTful endpoints**: Express MVC architecture with robust payload validation, rate-limiting, error handling, and authorization rules.
- **Relational Integrity**: Foreign key cascading, proper indexing, and clean model associations for variants, inventory, and audit tracking.
