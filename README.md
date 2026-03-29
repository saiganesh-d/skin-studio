# Skin Studio — Multi-Tenant SaaS Platform

Skin Studio is a comprehensive, multi-tenant appointment booking and clinic management system specifically built for dermatologists. It features a robust FastAPI backend, a seamless Next.js public-facing booking portal, and a secure Next.js administrative dashboard.

---

## 🏗️ System Architecture

The project is split into three main active directories:

### 1. `booking-service/` (Core Backend)
The beating heart of the platform. Built with **FastAPI** and **PostgreSQL**.
*   **Purpose:** Manages the database, all business logic, Multi-Tenancy (Row-Level Security), Authentication (JWT + OTP), and encryption of sensitive medical records.
*   **Key Features:** `slot_engine` for calculating availability, `status_machine` for appointment lifecycles, and `concern_mapper` for routing patient symptoms to the correct specialists.
*   **Docs:** Auto-generated at `/docs` when running.

### 2. `dashboard/` (Clinic Operations Portal)
The administrative UI built with **Next.js 15 (App Router)** and **Tailwind CSS**.
*   **Purpose:** Secure, role-based dashboard for Clinic Admins, Doctors, Staff, and Super Admins.
*   **Key Features:** Appointment management, slot creation, encrypted patient visit history, and clinic branding settings.
*   **Tech Stack:** React, Zustand (Auth/State), Radix UI (shadcn style), Framer Motion.

### 3. `web/` (Public Promotional Website & Booking Flow)
The patient-facing website built with **Next.js 15 (App Router)**.
*   **Purpose:** Serves as the primary promotional interface for clinics and houses the ultra-modern, multi-step appointment booking engine.
*   **Key Features:** Real API-integrated booking flow (`BookingPageV3`), OTP patient authentication, dynamic taxonomy fetching (specialities/concerns).
*   **Note on Versions:** Three previous aesthetic versions were merged into this single unified `web` engine. 

> **⚠️ DEPRECATED DIRECTORIES:**
> The `frontend/` and `backend/` directories contain legacy code from earlier prototypes and are **no longer actively used**. All public web components were merged into `web/`, and backend logic was migrated to `booking-service/`.

---

## 🚀 How to Run the Platform Locally

You will need to run three separate terminal instances to spin up the complete environment.

### Prerequisites
*   Python 3.12+ 
*   Node.js 20+
*   PostgreSQL (Running on port 5432)
*   Redis (Running on port 6379, required for API rate limiting)

---

### Step 1: Start the Backend (`booking-service`)

1. Open Terminal 1 and navigate to the backend directory:
   ```bash
   cd booking-service
   ```
2. Activate your virtual environment and install dependencies:
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   pip install -r requirements.txt
   ```
3. Set up the environment variables:
   * Copy `.env.example` to `.env`.
   * Ensure `DATABASE_URL` matches your local Postgres credentials.
   * Ensure `REDIS_URL` matches your local Redis instance.
4. Run Database Migrations and Seed Data:
   ```bash
   alembic upgrade head
   python app/seed_data.py
   ```
5. Start the FastAPI server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```
   *The API will be available at `http://localhost:8000`*

---

### Step 2: Start the Clinic Dashboard (`dashboard`)

1. Open Terminal 2 and navigate to the dashboard directory:
   ```bash
   cd dashboard
   ```
2. Install Node dependencies:
   ```bash
   npm install
   ```
3. Copy environment variables:
   * Create a `.env.local` file.
   * Add: `NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1`
4. Start the development server:
   ```bash
   npm run dev -- -p 3001
   ```
   *The Dashboard will be available at `http://localhost:3001/login`*

---

### Step 3: Start the Public Website (`web`)

1. Open Terminal 3 and navigate to the web directory:
   ```bash
   cd web
   ```
2. Install Node dependencies:
   ```bash
   npm install
   ```
3. Copy environment variables:
   * Create a `.env.local` file.
   * Add: `NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1`
4. Start the development server:
   ```bash
   npm run dev -- -p 3000
   ```
   *The Website will be available at `http://localhost:3000`*
   *The Booking flow is at `http://localhost:3000/book`*

---

## 🔐 Default Test Accounts

If you have seeded the database or want to register a new clinic, you can use the Super Admin features in the `dashboard` running at `http://localhost:3001`.

**Patient Login:**
*   Patients log in exclusively through the `web` frontend booking portal utilizing Phone-based OTP. 
*   *Note: In development environments, the OTP code is often printed in the terminal or displayed on the UI debug banner for easy access.*

## 📜 Development Rules
*   **No Mock Data:** We integrate directly with the APIs.
*   **Production Code Only:** No unhandled exceptions or `TODO:` placeholders.
*   **Security First:** Patient records must remain encrypted at rest via the `encryption` service in the backend. 
