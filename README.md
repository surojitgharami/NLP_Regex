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

