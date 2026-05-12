# DevPulse - v2 - Developer Mood Tracker

Track your daily mood, energy, and notes as a developer. Built with React, TypeScript and Express.

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Backend**: Node.js, Express, TypeScript
- **Deployment**: Vercel (Frontend), Railway (Backend)

## Getting Started

## Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
# Clone the repo
git clone https://github.com/jwachs2412/dev-pulse-v2.git
cd dev-pulse-v2

# Install frontend dependencies
cd client
npm install

# Install backend dependencies
cd ../server
npm install
```

### Running Locally

```bash
# Terminal 1 - Backend (from dev-pulse-v2/server)
npm run dev

# Terminal 2 - Frontend (from dev-pulse-v2/client)
npm run dev
```

### API Endpoints

| Method | Endpoint     | Description          |
| ------ | ------------ | -------------------- |
| GET    | /api/entries | Get all mood entries |
| POST   | /api/entries | Create a new entry   |
| GET    | /api/health  | Health check         |
