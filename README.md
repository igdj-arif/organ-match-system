# OrganMatch — Organ Donor & Recipient Matching System

A full-stack web app that connects organ donors and recipients through
compatibility-based matching (blood group, organ type, location, and urgency).

## Stack

- **Frontend:** React 19 + Vite, plain CSS (no Tailwind/UI kit), React Router
- **Backend:** Node.js + Express, MongoDB (Mongoose), JWT authentication, bcrypt password hashing

## Project structure

```
organ-match/
├── server/                # Express API
│   ├── config/db.js       # MongoDB connection
│   ├── models/            # User, MatchRequest, Notification
│   ├── controllers/       # Route handlers
│   ├── routes/             # Express routers
│   ├── middleware/auth.js # JWT verification
│   ├── utils/matching.js  # Blood/organ compatibility + priority ranking
│   └── server.js          # App entry point
└── client/                 # React app
    └── src/
        ├── api/axios.js        # Axios instance with JWT interceptor
        ├── context/AuthContext.jsx
        ├── components/         # Navbar, cards, badges, icons, etc.
        ├── pages/               # Landing, Login, Register, dashboards, etc.
        └── styles/              # Plain CSS design system
```

## 1. Backend setup

```bash
cd server
npm install
cp .env.example .env
```

Edit `.env`:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/organmatch
JWT_SECRET=replace_this_with_a_long_random_secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:5173
```

You need a MongoDB instance — either:
- Install MongoDB locally and make sure it's running (`mongod`), or
- Use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and paste its connection string into `MONGO_URI`.

Start the API:

```bash
npm run dev
```

You should see:
```
MongoDB connected: ...
OrganMatch API running on http://localhost:5000
```

Health check: `GET http://localhost:5000/api/health`

## 2. Frontend setup

In a **second terminal**:

```bash
cd client
npm install
npm run dev
```

Open the printed URL (typically `http://localhost:5173`). The Vite dev server proxies
any request to `/api/*` to `http://localhost:5000`, so the frontend and backend talk to
each other automatically in development — no extra config needed.

## 3. Using the app

1. Go to `/register`, create a **donor** account and a **recipient** account (use two
   different browsers/incognito windows, or log out and back in).
2. On first login you'll be prompted to complete your **Profile** — blood group, city,
   and organ details (organs you can donate, or the organ you need + urgency).
3. Once both profiles are complete, go to **Find Matches** to see a ranked list of
   compatible counterparts.
4. Open a match's **details** page to see the full compatibility breakdown and send a
   **request**.
5. The other user sees the request under **Requests**, can accept/decline it, and both
   sides get a **Notification**.

## API overview

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | – | Create an account |
| POST | `/api/auth/login` | – | Log in, returns JWT |
| GET  | `/api/auth/me` | ✔ | Current user |
| GET  | `/api/users/meta` | – | Blood groups / organs / urgency levels list |
| PUT  | `/api/users/profile` | ✔ | Update profile fields |
| PUT  | `/api/users/settings` | ✔ | Update notification preferences |
| PUT  | `/api/users/password` | ✔ | Change password |
| GET  | `/api/matches` | ✔ | Ranked matches for the logged-in user |
| GET  | `/api/matches/:userId` | ✔ | Compatibility detail vs one user |
| POST | `/api/requests` | ✔ | Send a match request |
| GET  | `/api/requests` | ✔ | List my sent/received requests |
| PATCH| `/api/requests/:id` | ✔ | Accept / decline / complete / cancel |
| GET  | `/api/notifications` | ✔ | List notifications |
| PATCH| `/api/notifications/:id/read` | ✔ | Mark one as read |
| PATCH| `/api/notifications/read-all` | ✔ | Mark all as read |

Protected routes require an `Authorization: Bearer <token>` header — the frontend's
axios instance (`client/src/api/axios.js`) attaches this automatically after login.

## Matching logic (`server/utils/matching.js`)

- **Blood compatibility** follows the standard donor→recipient chart (e.g. `O-` is a
  universal donor, `AB+` a universal recipient but can only donate to `AB+`).
- **Organ compatibility** requires the donor to list the exact organ the recipient needs.
- A match is only returned if **both** are true; the score (0–100) then adds bonuses for
  same-city location and the recipient's urgency level.
- For a **donor's** match list, results are also sorted with urgency as the primary key
  (critical patients surface first) — a simple priority queue.

## Notes

- Passwords are hashed with bcrypt before storage; plaintext passwords are never stored or logged.
- JWTs expire per `JWT_EXPIRES_IN` in `.env` (default 7 days).
- This is a matching/coordination tool, not a medical system of record — it does not
  replace clinical organ-matching protocols (HLA typing, crossmatching, transplant
  center review, etc.).
