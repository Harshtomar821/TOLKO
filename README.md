# TOLKO

TOLKO is a real-time language-learning platform for meeting language partners and practicing through conversation. Create a profile, find learners, send and accept friend requests, then chat or join a video call.

## Features

- Account registration, login, and profile onboarding
- Learner profiles with native and learning languages
- Recommended learners, friends, and friend requests
- Real-time messaging and video calls powered by Stream
- Responsive interface with selectable themes

## Tech stack

- **Frontend:** React, Vite, Tailwind CSS, DaisyUI
- **Backend:** Node.js, Express, MongoDB, Mongoose
- **Real-time chat and video:** Stream Chat and Stream Video

## Requirements

- Node.js and npm
- MongoDB (local or hosted)
- Stream credentials for chat and video features

## Setup

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/Harshtomar821/TOLKO.git
   cd TOLKO
   npm install --prefix backend
   npm install --prefix frontend
   ```

2. Create `backend/.env`:

   ```env
   PORT=5001
   MONGO_URI=mongodb://127.0.0.1:27017/tolko
   JWT_SECRET=replace-with-a-long-random-secret
   STREAM_API_KEY=your-stream-api-key
   STREAM_API_SECRET=your-stream-api-secret
   ```

   `PORT=5001` matches the API URL used by the frontend in development. The backend defaults to port `5000` if `PORT` is omitted.

3. Create `frontend/.env`:

   ```env
   VITE_STREAM_API_KEY=your-stream-api-key
   ```

   Use the same Stream API key as in the backend. The API key is intended for frontend use; **never put `STREAM_API_SECRET` in the frontend or commit credentials**.

4. Start the backend and frontend in separate terminals from the repository root:

   ```bash
   npm run dev --prefix backend
   ```

   ```bash
   npm run dev --prefix frontend
   ```

   Open the Vite URL shown in the frontend terminal (normally `http://localhost:5173`). The backend connects to MongoDB before it starts accepting requests.

## Build and production

Build the frontend with the root script:

```bash
npm run build
```

Start the backend with:

```bash
npm start
```

For production, set `NODE_ENV=production` and configure `PORT`, `MONGO_URI`, `JWT_SECRET`, `STREAM_API_KEY`, and `STREAM_API_SECRET` in the deployment environment. The backend serves the built frontend when `NODE_ENV` is `production`.
