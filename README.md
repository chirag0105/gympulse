# 🏋️ GymPulse

> The all-in-one platform for personal trainers and their clients.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite |
| Backend | Express.js |
| ORM | Sequelize |
| Database | MySQL |
| Auth | bcrypt + JWT (Google SSO planned) |

## Quick Start

### Prerequisites
- Node.js v20+ 
- MySQL 8.0+

### Setup

```bash
# Install all dependencies
npm run install:all

# Copy environment files
cp server/.env.example server/.env
# Edit server/.env with your MySQL credentials

# Run database migrations
cd server && npm run db:migrate

# Start development servers (client + server)
cd .. && npm run dev
```

### Available Scripts

| Script | Description |
|--------|------------|
| `npm run dev` | Start both client (port 3000) and server (port 5000) |
| `npm run dev:client` | Start React dev server only |
| `npm run dev:server` | Start Express dev server only |
| `npm run build` | Build React for production |
| `npm start` | Start production server |
| `npm run install:all` | Install dependencies for both client and server |

## Project Structure

```
gympulse/
├── client/          ← React + Vite (frontend)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── styles/
│   └── index.html
├── server/          ← Express.js (backend API)
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── index.js
│   └── .env.example
├── .gsd/            ← Project documentation
└── package.json     ← Root monorepo scripts
```

## License

Private — All rights reserved.
