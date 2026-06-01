# Wonderlust

An Airbnb-style full-stack web application for listing and discovering travel stays.

Built with Node.js, Express, MongoDB, EJS, Cloudinary, and Mapbox.

---

## Features

- User registration and login (local + Google OAuth)
- Create, edit, delete listings with image upload
- Interactive Mapbox map on each listing
- Star ratings and reviews
- Category and search filtering
- Flash messages and form validation
- Responsive design

---

## Local Setup

### 1. Clone the repo

```bash
git clone https://github.com/YOUR_USERNAME/wonderlust.git
cd wonderlust
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in `.env` with your real values (see Required Environment Variables below).

### 4. Seed the database (optional)

```bash
node init/index.js
```

### 5. Start the app

```bash
npm start
```

Visit `http://localhost:3003`

---

## Required Environment Variables

| Variable | Description |
|---|---|
| `ATLASDB_URL` | MongoDB Atlas connection string |
| `SECRET` | Session secret (long random string) |
| `CLOUD_NAME` | Cloudinary cloud name |
| `CLOUD_API_KEY` | Cloudinary API key |
| `CLOUD_API_SECRET` | Cloudinary API secret |
| `MAP_TOKEN` | Mapbox public access token |
| `NODE_ENV` | Set to `production` on server |
| `PORT` | Port number (default 3003) |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID (optional) |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret (optional) |
| `GOOGLE_CALLBACK_URL` | Google OAuth callback URL (optional) |

---

## Service Setup

### MongoDB Atlas
1. Sign up at [mongodb.com/atlas](https://mongodb.com/atlas) — free M0 tier
2. Create a cluster → Database Access → add a user
3. Network Access → Allow from anywhere (`0.0.0.0/0`)
4. Connect → Drivers → copy the connection string
5. Replace `<password>` and add `/wonderlust` before the `?`

### Cloudinary
1. Sign up at [cloudinary.com](https://cloudinary.com) — free tier
2. Dashboard → copy Cloud Name, API Key, API Secret

### Mapbox
1. Sign up at [mapbox.com](https://mapbox.com) — free tier
2. Account → copy your Default public token

---

## Deploy to Render

1. Push code to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo
4. Set:
   - Build Command: `npm install`
   - Start Command: `node app.js`
5. Add all environment variables from the table above
6. Click **Deploy**

---

## Tech Stack

- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose
- **Auth:** Passport.js (local + Google OAuth)
- **Views:** EJS, ejs-mate
- **Storage:** Cloudinary (image uploads)
- **Maps:** Mapbox GL JS
- **Styling:** Bootstrap 5, custom CSS
