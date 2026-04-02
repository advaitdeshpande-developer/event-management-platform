# Event Management Platform

A modern, full-stack Event Management Platform built with React, Vite, Node.js, and Express. It utilizes an in-memory data store for easy local testing without any external database dependencies.

## Features

- **Frontend**: Built with React (Vite) and Tailwind CSS v4, featuring a modern, premium glassmorphism aesthetic with micro-animations.
- **Backend**: Built with Node.js and Express. It uses Role-Based Access Control (RBAC) powered by JSON Web Tokens (JWT).
- **Authentication**: User Signup, Login, and Protected roles.
- **Dashboards**: 
  - Admin Dashboard for event creation, updating, and deletion.
  - User Dashboard for viewing registered events.

## Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.

## Getting Started

### 1. Start the Backend

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server (runs on `http://localhost:5000`):
   ```bash
   node server.js
   ```

### 2. Start the Frontend

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Access the portal at `http://localhost:5173`.

## Demo Credentials

The backend comes pre-seeded with mockup data so you can log in immediately.

- **Admin Demo:** `admin@test.com` / `admin123`
- **User Demo:** `user@test.com` / `user123`

## Project Structure

- `backend/`: Express Server, Auth middleware, and API Controllers.
- `frontend/`: React components, Pages, Tailwind CSS utilities, and Context store.
