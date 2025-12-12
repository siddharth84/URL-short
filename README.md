# URL Shortener (Monorepo)

A full-stack URL shortener application built with **Node.js**, **Express**, **MongoDB**, **Redis**, and **React**.

## 🚀 Features

- **Shorten URLs**: Instantly generate short aliases for long URLs.
- **Redirection**: Seamlessly redirects users to the original URL.
- **Caching**: Uses Redis to cache popular URLs for lightning-fast redirects.
- **Rate Limiting**: Prevents abuse by limiting the number of requests.
- **Analytics**: Tracks click counts for each URL (stored in MongoDB).
- **Responsive UI**: Modern, dark-themed frontend built with React and TailwindCSS.

## 🛠 Tech Stack

### Backend (`apps/backend`)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose)
- **Caching**: Redis
- **Language**: TypeScript

### Frontend (`apps/frontend`)
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: TailwindCSS 3
- **Language**: TypeScript

## 📂 Project Structure

This project is a **Monorepo** managed by npm workspaces.

```
/
├── apps/
│   ├── backend/    # Express API
│   └── frontend/   # React Client
├── package.json    # Root configuration
└── README.md
```

## 🏁 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Running locally or Atlas URI)
- Redis (Running locally or remote URI)

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/siddharth84/URL-short.git
    cd URL-short
    ```

2.  **Install dependencies** (from root):
    ```bash
    npm install
    ```

### Configuration

Create a `.env` file in `apps/backend/` with the following variables:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/urlshortener
REDIS_URL=redis://localhost:6379
# OR for Redis Cloud
# REDIS_URL=redis://:password@host:port
```

### Running the Application

You can run both services from the root directory:

**Start Backend:**
```bash
npm run dev:backend
# API runs on http://localhost:3000
```

**Start Frontend:**
```bash
npm run dev:frontend
# UI runs on http://localhost:5173
```

## 📝 API Endpoints

- `POST /shorten`: JSON body `{ "originalUrl": "https://..." }` -> Returns shortened URL.
- `GET /:alias`: Redirects to the original URL.

## 📄 License

ISC
