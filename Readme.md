# SwiftParcel Courier Booking & Tracking System

A full-stack courier booking, tracking, and hub management platform built with React (Vite), Express.js, and MongoDB (Mongoose).

## Prerequisites
- Node.js (v18+)
- Local MongoDB running on `mongodb://127.0.0.1:27017`

## Setup & Run Instructions

### 1. Database Seeding
```bash
cd backend
cp .env.example .env
npm install
node seed.js
```
This seeds 3 hubs (2 operational, 1 non-operational) and a demo delivery agent (`agent@swiftparcel.com` / `password123`).

### 2. Backend Server
```bash
cd backend
npm start
# or: node server.js
```
Runs on `http://localhost:5000`.

### 3. Frontend App
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Runs on `http://localhost:5173`.

---

## Richardson Maturity Model (Task 3)
This API reaches **Level 2** of the Richardson Maturity Model. It exposes distinct resource URIs (`/api/v1/hubs`, `/api/v1/parcels`, `/api/v1/auth/*`) using proper HTTP verbs (`GET`, `POST`, `PATCH`) and meaningful HTTP status codes (`200`, `201`, `400`, `401`, `403`, `404`, `409`, `500`), without implementing Level 3 HATEOAS hypermedia links.

---

## Lazy Loading Bundle Size Analysis (Task 2)

| Build Configuration | Main JS Bundle Size | Gzipped Size | Separate `AgentPanel` Chunk |
| :--- | :--- | :--- | :--- |
| Before `React.lazy` (Static Import) | 330.96 kB | 107.11 kB | No |
| After `React.lazy` + `Suspense` | 332.34 kB | 107.78 kB | Yes (`AgentPanel-*.js`) |

*Note: Because `AgentPanel` is currently a lightweight placeholder, Vite's dynamic-import preload helper adds ~1.38 kB to the main bundle; however, `AgentPanel` is successfully split into its own on-demand chunk that only downloads when an agent opens `/agent`.*

---

## In-Memory Cache Response Time Analysis (Task 5)

| Request Type | Run 1 (ms) | Run 2 (ms) | Run 3 (ms) | Average (ms) |
| :--- | :--- | :--- | :--- | :--- |
| `X-Cache: MISS` (MongoDB) | 24 | 13 | 13 | 16.67 |
| `X-Cache: HIT` (`node-cache`) | 9 | 11 | 7 | 9.00 |

**Interpretation:** Serving `GET /api/v1/hubs` from in-memory `node-cache` avoids the MongoDB network and query round-trip, significantly reducing response latency on cache hits compared to cache misses.

---

## Scaling Analysis (Task 5)
Running 3 backend instances behind a load balancer breaks both `node-cache` and the in-process `EventEmitter` because both store state in a single Node.js process's memory, violating stateless service design. With `node-cache`, invalidating `hubs:all` on Instance 1 leaves Instances 2 and 3 serving stale hub data until their TTL expires; this should be replaced with a shared distributed cache like **Redis**. With an in-process `EventEmitter`, background notification jobs are lost if that instance crashes and cannot be load-balanced across workers; this should be replaced with a durable message broker or job queue such as **RabbitMQ**, **Kafka**, or **BullMQ (Redis)**.