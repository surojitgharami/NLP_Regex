# Structured Data Extractor

A full-stack web application that processes unstructured text to extract and categorize emails, phone numbers, and URLs using regex patterns. 

Built with a **Next.js + Tailwind CSS** frontend and a **Node.js + Express + TypeScript** REST API backend. It allows users to input messy text and receive a structured, validated response, highlighting valid and invalid matches along with the regex rules applied.

---

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── index.ts              # Express app entry point
│   │   ├── types/
│   │   │   └── index.ts          # Shared TypeScript types
│   │   ├── routes/
│   │   │   └── extract.ts        # POST /api/extract route handler
│   │   └── utils/
│   │       └── extractor.ts      # Regex patterns + validation logic
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/                      # Next.js Application Source
│   ├── package.json
│   ├── tailwind.config.ts        # Tailwind CSS styling config
│   └── tsconfig.json
└── README.md
```

---

## Features

- **Email Extraction**: Finds and validates email addresses against robust patterns.
- **Phone Number Extraction**: Extracts phone numbers in various formats (e.g., E.164, local formats) and flags suspicious ones.
- **URL Extraction**: Captures HTTP/HTTPS links and validates their structure.
- **Clear Match Status**: Validates matches as `valid`, `suspicious`, or `invalid` with clear reasoning.
- **Responsive UI**: A clean, responsive interface built with Next.js and Tailwind CSS.

---

## Setup & Running Locally

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### 1. Start the Backend

```bash
cd backend
npm install
npm run dev
```

The backend server will start on **http://localhost:4000** by default.

### 2. Start the Frontend

Open a new terminal window:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on **http://localhost:3000** by default. Open this URL in your browser to interact with the application.

---

## API Reference

### `POST /api/extract`

Extracts and validates emails, phone numbers, and URLs from the provided text.

**Request Body**
```json
{
  "text": "Call us at +1-800-555-1234 or email hello@example.com. Visit https://example.com"
}
```

**Success Response `200`**
```json
{
  "emails": [
    { "value": "hello@example.com", "status": "valid" }
  ],
  "phones": [
    { "value": "+1-800-555-1234", "status": "valid" }
  ],
  "urls": [
    { "value": "https://example.com", "status": "valid" }
  ],
  "regexRules": {
    "email": "...",
    "phone": "...",
    "url": "..."
  },
  "errors": []
}
```

**Match Status Values**

| Status       | Meaning                                             |
|--------------|-----------------------------------------------------|
| `valid`      | Passed all validation checks                        |
| `suspicious` | Matched the pattern but has a minor issue           |
| `invalid`    | Failed a core validation rule                       |

---

## Regex Rules & Validation

### Email
- **Rule**: `local@domain.tld` – broad match, validated in a second pass
- **Validation**:
  - Must have exactly one `@`
  - Local part must not be empty or start/end with a dot
  - Domain must include a TLD of at least 2 characters

### Phone
- **Rule**: Common formats: `+1-800-555-5555`, `(555) 555-5555`, etc.
- **Validation**:
  - Must have 7–15 digits (E.164 standard)
  - 7–8 digit numbers flagged as suspicious (local number only)

### URL
- **Rule**: `http://` and `https://` links only
- **Validation**:
  - Parsed with the native `URL` constructor
  - `localhost`, loopback IPs, and raw IP addresses are flagged as suspicious

---

Here's the full process — pushing to GitHub and deploying both projects:

---

## Step 1 — Create the GitHub repository

Go to [github.com/new](https://github.com/new) and create a **single repo** called `structured-data-extractor`. Keep it public, don't add a README (you already have one).

---

## Step 2 — Set up your local project

Open your terminal inside the root folder and run:

```bash
# Make sure your folder looks like this first:
# structured-data-extractor/
# ├── backend/
# └── frontend/

git init
git add .
git commit -m "initial commit: backend and frontend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/structured-data-extractor.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

---

## Step 3 — Add a root `.gitignore`

Before committing, create a `.gitignore` at the root level so you don't push `node_modules`:

```
node_modules/
.env
.next/
dist/
```

---

## Step 4 — Deploy the Backend (Render — free)

1. Go to [render.com](https://render.com) and sign in with GitHub
2. Click **New → Web Service**
3. Connect your `structured-data-extractor` repo
4. Fill in the settings:

| Field | Value |
|---|---|
| Root Directory | `backend` |
| Runtime | `Node` |
| Build Command | `npm install && npm run build` |
| Start Command | `npm start` |

5. Click **Deploy**. Render gives you a live URL like `https://your-app.onrender.com`

---

## Step 5 — Deploy the Frontend (Vercel — free)

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New → Project**
3. Import your `structured-data-extractor` repo
4. Fill in the settings:

| Field | Value |
|---|---|
| Root Directory | `frontend` |
| Framework Preset | `Next.js` (auto-detected) |
| Build Command | `npm run build` |

5. Add an **Environment Variable** so the frontend knows where the backend is:
   - Key: `NEXT_PUBLIC_API_URL`
   - Value: `https://your-app.onrender.com` (your Render URL from Step 4)

6. Click **Deploy**. Vercel gives you a live URL like `https://your-app.vercel.app`

---

## Step 6 — Update the frontend to use the env variable

In `src/lib/api.ts`, change the hardcoded localhost URL to use the environment variable:

```ts
const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export async function extractData(text: string): Promise<ExtractionResult> {
  const res = await fetch(`${BASE_URL}/api/extract`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  ...
}
```

Commit and push this change — Vercel will auto-redeploy.

```bash
git add .
git commit -m "fix: use env variable for API URL"
git push
```

---

## Step 7 — Fix CORS on the backend

On Render your backend runs on a different domain than your Vercel frontend, so you need to allow it. In `backend/src/index.ts`, update the CORS config:

```ts
app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://your-app.vercel.app"   // ← your actual Vercel URL
  ]
}));
```

Commit and push — Render will auto-redeploy.

---

## Final result

| Part | Platform | URL |
|---|---|---|
| Frontend | Vercel | `https://your-app.vercel.app` |
| Backend | Render | `https://your-app.onrender.com` |
| Code | GitHub | `github.com/YOU/structured-data-extractor` |

Both platforms watch your `main` branch — every `git push` triggers an automatic redeployment. That's a solid deployment story for your college submission too.
