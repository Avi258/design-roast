# Design Roast — Setup Guide

A production-ready AI-powered design critique platform built with Next.js, Tailwind CSS, and Google Gemini API.

## Quick Start

### 1. Get a Google API Key (Free)

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Click **"Create API Key"**
3. Copy the key (starts with `AIza...`)

### 2. Configure the App

```bash
cd design-roast
cp .env.local.example .env.local
# Edit .env.local and paste your API key:
# GOOGLE_API_KEY=AIza...
```

### 3. Install & Run

```bash
npm install
npm run dev
# Open http://localhost:3000
```

## What's Included

- **Landing page** — Hero with features, principles, critique modes
- **Upload flow** — Drag-and-drop, design type selector, critique mode choice
- **Analysis** — Real-time AI review via Gemini API
- **Results page** — Score ring, category breakdown, 17-principle audit, shareable roast card
- **Sample route** — `/sample` shows demo results without uploading

## Security

- Server-side image validation (MIME magic bytes)
- Rate limiting (5 analyses per minute per IP)
- Images analyzed in memory, never stored
- Security headers on all routes
- API keys never exposed to client

## Deployment

### Vercel (Recommended)

```bash
vercel
# Add GOOGLE_API_KEY environment variable in Vercel dashboard
```

### Self-Hosted

```bash
npm run build
npm run start
# Set GOOGLE_API_KEY environment variable
```

## Environment Variables

- **GOOGLE_API_KEY** (required) — Google Gemini API key from [AI Studio](https://aistudio.google.com/app/apikey)
- **NEXT_PUBLIC_APP_URL** (optional) — Your app's public URL

## Tech Stack

- **Framework:** Next.js 16 (Turbopack)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **AI:** Google Generative AI (Gemini 2.0 Flash)
- **Image Export:** html-to-image
- **Form:** React Hook Form + Zod

## API Routes

### `POST /api/analyze`

Analyzes a design image and returns detailed critique.

**Request:**
```
multipart/form-data:
- file: File (PNG, JPG, JPEG, WEBP, max 10MB)
- designType: "website" | "mobile-app" | "poster" | "branding" | "social-media" | "presentation" | "packaging" | "other"
- roastMode: "mentor" | "creative-director" | "roast"
```

**Response:**
```json
{
  "id": "uuid",
  "overallScore": 74,
  "designType": "website",
  "roastMode": "roast",
  "summary": "...",
  "bestCompliment": "...",
  "bestRoast": "...",
  "categoryScores": [...],
  "strengths": [...],
  "issues": [...],
  "principlesAudit": [...],
  "createdAt": "2026-06-08T..."
}
```

## Design Critique Modes

### Mentor
Supportive and constructive feedback from a senior designer who wants you to succeed.

### Creative Director
Direct, demanding, high-standards feedback. No fluff, no filler.

### Roast Mode
Sharp, witty, educational feedback that's shareable and memorable.

## File Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── proxy.ts              # Security headers
│   ├── api/analyze/route.ts  # Analysis endpoint
│   ├── upload/page.tsx       # Upload form
│   ├── results/[id]/page.tsx # Results page
│   └── sample/page.tsx       # Demo results
├── components/
│   ├── upload/
│   │   ├── DropZone.tsx      # Drag-and-drop
│   │   ├── ModeSelector.tsx  # Critique mode picker
│   │   └── AnalyzingState.tsx # Loading overlay
│   ├── results/
│   │   ├── ScoreRing.tsx     # Animated score circle
│   │   ├── CategoryScores.tsx # 8 category breakdown
│   │   ├── PrinciplesAudit.tsx # 17-principle audit
│   │   ├── IssueCard.tsx     # Issue details
│   │   └── RoastCard.tsx     # Shareable card
│   └── ui/                   # shadcn components
├── lib/
│   ├── ai.ts                 # Gemini API integration
│   ├── security.ts           # Validation & rate limiting
│   └── utils.ts              # Helpers
└── types/
    └── index.ts              # TypeScript interfaces
```

## Performance

- **First page load:** ~1.2s (Turbopack)
- **Analysis time:** 20–40 seconds (Gemini API)
- **Results page:** Interactive in <100ms
- **Image export:** <1s

## License

Built for public launch.
