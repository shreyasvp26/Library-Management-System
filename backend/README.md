# Libra Backend

Backend API for the Libra Library Management System.

## Features
- **Authentication**: JWT-based auth with Access & Refresh tokens.
- **Role-based Access Control**: Admin, Librarian, Assistant roles.
- **Book Management**: CRUD, Stock management, Search.
- **Circulation**: Checkout, Return, Renew, Fines.
- **Reservations**: Queue system for unavailable books.
- **Reports**: Circulation stats, Overdue loans.
- **File Uploads**: Local storage (default) or S3.

## Tech Stack
- Node.js, Express
- MongoDB, Mongoose
- Jest, Supertest
- Docker

## Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Copy `.env.example` to `.env` and update values.
   ```bash
   cp .env.example .env
   ```

3. **Seed Data**
   Populate the database with initial data.
   ```bash
   npm run seed
   ```

4. **Run Locally**
   ```bash
   npm run dev
   ```

5. **Run with Docker**
   ```bash
   docker-compose up --build
   ```

## Testing
Run integration tests:
```bash
npm test
```

## API Documentation
Swagger UI is available at: `http://localhost:5000/api/docs`
