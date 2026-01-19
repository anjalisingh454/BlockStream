# 🚀 Professional Blockchain Indexer (BTC & ETH)

A high-performance, production-ready blockchain indexer that monitors Bitcoin and Ethereum networks, stores blocks/transactions in PostgreSQL, and serves them via a modern React dashboard.

## ✨ Key Features
- **Multi-Chain**: Real-time tracking for ETH and BTC.
- **Production-Grade**: 
  - Helmet.js & Rate Limiting for security.
  - Winston logging for traceability.
  - Sequelize Migrations for database versioning.
  - Graceful shutdown handlers.
- **Performance**: 
  - Sequelize connection pooling.
  - Batch data imports.
  - Lazy-loaded frontend components.
- **Dockerized**: One-command setup for Backend, Frontend, Postgres, and Redis.

---

## 🛠️ Quick Start (Docker)

The fastest way to run the entire stack:

```bash
# Clone the repository
git clone <your-repo-url>
cd blockdag/BTC and ETH indexer

# Start the stack
docker-compose up --build
```

- **Frontend**: [http://localhost:8080](http://localhost:8080)
- **Backend API**: [http://localhost:5000](http://localhost:5000)
- **Health Check**: [http://localhost:5000/health](http://localhost:5000/health)

---

## 📦 Deployment

### Railway / Render
1. Connect your GitHub repository.
2. Add the environment variables from `.env.production.example`.
3. Set the build commands as defined in the `package.json` files.

---

## 🔍 API Documentation

### `GET /api/blocks`
Returns a paginated list of blocks.
- **Query Params**: `chain` (ETH|BTC), `limit`, `offset`.

### `GET /api/blocks/:id`
Returns detailed info for a block number or hash, including transactions.

### `GET /api/txs/:hash`
Returns details for a specific transaction.

### `GET /api/search?q=<query>`
Smart search for blocks or transactions.

---

## 🧪 Development & Testing

### Ngrok (Public URL Testing)
To expose your local backend for external testing (useful for webhooks or remote mobile testing):

```bash
./scripts/ngrok.sh
```

### Database Migrations
Always use migrations for schema changes:
```bash
cd server
npx sequelize-cli db:migrate
```

---

## 📄 License
MIT
