# Compensation Intelligence System

Compensation Intelligence System is a backend service for comparing compensation across companies using normalized levels instead of job titles. It helps keep pay data comparable by mapping company-specific levels to a shared tier model.

## Getting Started

### Prerequisites

- Node.js 20+
- npm
- PostgreSQL

### Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy environment variables:
   ```bash
   cp .env.example .env
   ```
3. Generate Prisma client:
   ```bash
   npx prisma generate
   ```
4. Start the app:
   ```bash
   npm run start:dev
   ```
