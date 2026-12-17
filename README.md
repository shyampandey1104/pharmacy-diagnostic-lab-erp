    # PharmaLab Retail Pharmacy & Diagnostic Lab ERP

    > Full-Stack Pharmacy & Pathology ERP — Batch Expiry Alerts, GST POS, Sample Tracking & Lab Reports

    ![Stack](https://img.shields.io/badge/Stack-React%20%2B%20FastAPI%20%2B%20Frappe-0f172a?style=flat-square)
    ![Frontend](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Tailwind%20CSS-2563eb?style=flat-square)
    ![License](https://img.shields.io/badge/License-MIT-10b981?style=flat-square)

    ## Architecture Overview

    ```mermaid
    flowchart LR
        UI["React 18 + Vite + Tailwind Dashboard"] -->|REST JSON| API["FastAPI + SQLAlchemy Backend"]
        API --> DB["Persistent Database / Seed Engine"]
        API -.->|Optional Sync| FRAPPE[Frappe / ERPNext App DocTypes]
    ```

    ## Core Modules Included

    - **Medicine Batches & Expiry** (`/api/inventory`): Manage Medicine Batch records with real-time search, creation modal, status workflows, and deletion.
- **Lab Sample Tracking** (`/api/samples`): Manage Lab Sample records with real-time search, creation modal, status workflows, and deletion.
- **Pharmacy POS Bills** (`/api/pos_bills`): Manage POS Invoice records with real-time search, creation modal, status workflows, and deletion.
- **Stockist Purchases** (`/api/suppliers`): Manage Purchase Order records with real-time search, creation modal, status workflows, and deletion.

    ## REST API Reference

    | Methods | Endpoint | Description |
    | --- | --- | --- |
    | `GET` | `/health` | Service health check |
    | `GET` | `/api/dashboard` | Real-time KPI & record count summary |
    | `GET / POST / DELETE` | `/api/inventory` | Full CRUD for Medicine Batches & Expiry |
| `GET / POST / DELETE` | `/api/samples` | Full CRUD for Lab Sample Tracking |
| `GET / POST / DELETE` | `/api/pos_bills` | Full CRUD for Pharmacy POS Bills |
| `GET / POST / DELETE` | `/api/suppliers` | Full CRUD for Stockist Purchases |

    ## Quick Start

    ### 1. Run Backend API
    ```bash
    cd backend && pip install -r requirements.txt && uvicorn app.main:app --reload --port 8007
    ```

    ### 2. Run React Frontend
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

    ### 3. Run with Docker Compose
    ```bash
    docker compose up --build
    ```

    ### Frappe / ERPNext Bench Installation
    ```bash
    bench get-app https://github.com/shyampandey1104/pharmacy-diagnostic-lab-erp
    bench --site your-site.local install-app pharmalab_erp
    ```

    ## Project Structure

    ```text
    pharmacy-diagnostic-lab-erp/
    ├── backend/          # FastAPI + SQLAlchemy REST API, models, seed data & tests
    ├── frontend/         # React 18 + Vite + Tailwind CSS + Recharts Dashboard
    ├── frappe_app/       # Frappe / ERPNext custom DocTypes & whitelisted APIs
    ├── docker-compose.yml
    └── README.md
    ```

    ## Author

    Built by **Shyamkumar Pandey** ([@shyampandey1104](https://github.com/shyampandey1104)).
