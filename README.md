# Local Services Booking App

A full-stack MERN application for booking local services.

## Project Structure

- `server/`: Backend (Node.js, Express, MongoDB)
- `client/`: Frontend (React, Vite, Tailwind CSS)

## Prerequisites

- Node.js
- MongoDB (running locally or cloud URI)

## Setup & Run

### 1. Backend Setup

```bash
cd server
npm install
# Create .env file with MONGO_URI, JWT_SECRET, PORT (done)
npm start
```

Server runs on `http://localhost:5000`.

### 2. Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## Features

- User & Provider Authentication
- Service Listing
- Booking Management
- Responsive UI with Tailwind CSS

## Tech Stack

- **MongoDB**: Database
- **Express.js**: Backend Framework
- **React.js**: Frontend Library
- **Node.js**: Runtime
- **Tailwind CSS**: Styling
- **Vite**: Build Tool
