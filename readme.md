# Nexora

**Six AI tools for writing and images, in one workspace.**

Write an article, title it, generate its cover image, clean up photos, and get your resume reviewed or matched against a job description — behind a single sign-in, with everything saved to your dashboard.

**Live demo:** [nexoraaitool.vercel.app](https://nexoraaitool.vercel.app/)

![Nexora landing page](screenshots/landing.png)

![Nexora dashboard](screenshots/dashboard.png)

---

## Features

| Tool | What it does | Plan |
| --- | --- | --- |
| **Write article** | Turns a topic into a structured draft with headings, in three lengths. Text streams in as it is written. | Free |
| **Blog titles** | Suggests title options for a keyword in one of eight categories. | Free |
| **Generate image** | Creates an image from a description in seven styles (Realistic, Ghibli, Anime and more). | Premium |
| **Remove background** | Cuts the subject out of a photo onto a transparent background. | Premium |
| **Remove object** | Removes one named object from a photo and fills the gap. | Premium |
| **Review resume** | Reads a PDF resume and returns strengths, weaknesses and improvements. | Premium |
| **Match resume to job** | Scores a resume against a job description and returns matched and missing skills, rewritten bullet points, a tailored summary and next steps. | Premium |

Also included:

- **Dashboard** with every creation and the prompt that produced it, newest first.
- **Community feed** where users publish images and like each other's work.
- **Free and Premium plans** with in-app upgrade, powered by Clerk Billing. Free users get 10 generations across the writing tools.

## Engineering highlights

- **Streaming responses.** Article, title and resume-review endpoints stream text as newline-delimited JSON (`?stream=1`). The client reveals it at a steady reading pace, word by word. Results are saved and usage is counted only after the stream completes; if the user leaves, the request is aborted and nothing is saved.
- **Structured AI output.** Resume matching uses Gemini's JSON-schema mode, so the report is validated data (score, skill lists, rewrites) rather than free text. The prompt forbids inventing experience and ignores instructions embedded in the uploaded content.
- **Image progress UI.** Image tools show a shimmer, an estimated percentage and a blur-in reveal once the file has loaded.
- **Real downloads.** Cross-origin Cloudinary images are fetched as blobs and saved locally, with a Cloudinary `fl_attachment` fallback.
- **One design system.** Landing page and app share a dark theme built on Tailwind CSS v4 tokens, with scroll animations from Motion (Framer Motion) that respect `prefers-reduced-motion`.
- **Accessible by default.** Keyboard-reachable controls, visible focus states, labelled inputs and WCAG AA text contrast.

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite 7, React Router 7, Tailwind CSS 4, Motion (Framer Motion), Lucide icons, React Markdown, React Hot Toast |
| Backend | Node.js, Express 5, Multer (uploads), express-validator, pdf-parse |
| Database | MongoDB with Mongoose |
| Auth and billing | Clerk (sign-in, user profiles, subscription plans) |
| AI and media | Google Gemini 2.5 Flash-Lite (text, via the OpenAI SDK's compatible endpoint), Clipdrop (text-to-image), Cloudinary (storage, background and object removal) |
| Hosting | Vercel (frontend and backend) |

## Architecture

```mermaid
flowchart LR
    U[Browser<br/>React + Vite] -- Clerk session token --> A[Express API]
    U -- sign-in, billing --> C[Clerk]
    A -- verify user and plan --> C
    A -- text, streamed --> G[Google Gemini]
    A -- text-to-image --> D[Clipdrop]
    A -- upload, background and object removal --> CL[Cloudinary]
    A -- creations, likes --> M[(MongoDB)]
```

Every `/api` route requires a signed-in Clerk user. A middleware reads the user's plan and free-usage count from Clerk before each AI request, so limits are enforced on the server.

## API

All routes need an `Authorization: Bearer <Clerk session token>` header.

| Method | Route | Description |
| --- | --- | --- |
| POST | `/api/ai/generate-article` | Generate an article. Add `?stream=1` to stream. |
| POST | `/api/ai/generate-blog-title` | Generate blog titles. Add `?stream=1` to stream. |
| POST | `/api/ai/generate-image` | Generate an image (Premium). |
| POST | `/api/ai/remove-image-background` | Remove an image background (Premium, multipart `image`). |
| POST | `/api/ai/remove-image-object` | Remove a named object (Premium, multipart `image` + `object`). |
| POST | `/api/ai/resume-review` | Review a PDF resume (Premium, multipart `resume`). Add `?stream=1` to stream. |
| POST | `/api/ai/resume-match` | Match a resume to a job description (Premium, multipart `resume` + `jobDescription`). |
| GET | `/api/user/get-user-creations` | The signed-in user's creations. |
| GET | `/api/user/get-published-creation` | All published Community images. |
| POST | `/api/user/toggle-like-creation` | Like or unlike a Community image. |

Streaming responses use `Content-Type: application/x-ndjson`, one event per line:

```json
{"type":"delta","text":"Artificial intelligence"}
{"type":"done"}
```

## Getting started

### Prerequisites

- Node.js 20.19 or newer (required by Vite 7)
- A MongoDB database (local or MongoDB Atlas)
- Accounts and API keys for [Clerk](https://clerk.com), [Google AI Studio](https://aistudio.google.com) (Gemini), [Clipdrop](https://clipdrop.co/apis) and [Cloudinary](https://cloudinary.com)

### 1. Clone

```bash
git clone https://github.com/JatinSasoni/SaaS-Application.git
cd SaaS-Application
```

### 2. Backend

```bash
cd server
npm install
```

Create `server/.env`:

```bash
PORT=3000
DATABASE_URL=your_mongodb_connection_string

CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

GEMINI_API_KEY=your_gemini_api_key
CLIPDROP_API_KEY=your_clipdrop_api_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Start the API:

```bash
npm run dev
```

### 3. Frontend

```bash
cd Client
npm install
```

Create `Client/.env`:

```bash
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
VITE_BASE_URL=http://localhost:3000
```

Start the app:

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### 4. Plans (optional)

To enable upgrades, create a plan with the key `premium` in **Clerk Dashboard → Billing**. The app checks for this key to unlock Premium tools.

## Project structure

```
SaaS-Application/
├── Client/                     # React frontend
│   ├── api/axios.jsx           # API client
│   └── src/
│       ├── Components/
│       │   ├── App/            # Shared app UI kit, streaming and download helpers
│       │   ├── Landing/        # Landing page sections and motion helpers
│       │   ├── Sidebar.jsx
│       │   └── CreationItems.jsx
│       ├── Pages/              # Dashboard, the AI tools, Community, Plans
│       ├── App.jsx             # Routes
│       └── index.css           # Design tokens and theme
├── server/                     # Express backend
│   ├── Controller/             # AI tools and user handlers
│   ├── Routes/                 # /api/ai and /api/user
│   ├── middleware/             # Plan and usage checks, validation
│   ├── Models/                 # Mongoose models
│   ├── utils/stream.js         # Streaming (NDJSON) helpers
│   └── config/                 # MongoDB, Cloudinary, Multer
└── screenshots/
```

## Deployment

Both apps are deployed on Vercel. The backend uses `server/vercel.json` to run Express as a serverless function. Add the same environment variables in each Vercel project, and set `VITE_BASE_URL` to the deployed backend URL.

## Roadmap

- Chat with your saved creations (retrieval-augmented generation with vector search)
- One-prompt blog pipeline: outline, article, SEO title and cover image in one flow
- Usage meter, rate limiting and per-request cost tracking
- Background job queue for slow image tasks
- Automated tests and CI (Vitest, Supertest, GitHub Actions)
- Export to PDF and DOCX

## Author

**Jatin Sasoni** — built as a college project and expanded since.

Feedback and issues are welcome on [GitHub](https://github.com/JatinSasoni/SaaS-Application/issues).
