# Anthropic → Google Gemini Migration

Completed: 2026-06-08

## What Changed

### API Integration
- **Before:** `@anthropic-ai/sdk` (Claude 3 Opus)
- **After:** `@google/generative-ai` (Gemini 2.0 Flash)

### Environment Variables
- **Before:** `ANTHROPIC_API_KEY=sk-ant-...`
- **After:** `GOOGLE_API_KEY=AIza...`

### Key Files Modified

1. **`src/lib/ai.ts`**
   - Replaced Anthropic client initialization with Google Generative AI
   - Updated system prompt and analysis prompt (functionality unchanged)
   - Model: `gemini-2.0-flash-exp`
   - Image format: Same (PNG, JPG, JPEG, WEBP)
   - JSON response handling: Same format, minor parsing adjustments

2. **`src/app/api/analyze/route.ts`**
   - Added `GOOGLE_API_KEY` validation
   - Security validation unchanged
   - Rate limiting unchanged
   - File upload validation unchanged

3. **`src/app/page.tsx`**
   - Updated hero badge: "Powered by Google Gemini"
   - All UI and functionality unchanged

4. **`.env.local.example`**
   - Updated with Google API key format and link to AI Studio

5. **`package.json`**
   - Removed: `@anthropic-ai/sdk`
   - Added: `@google/generative-ai`

## No Breaking Changes

- ✅ All routes work identically
- ✅ All UI components unchanged
- ✅ Same analysis output format (JSON)
- ✅ Same security measures
- ✅ Same file upload handling
- ✅ Rate limiting unchanged
- ✅ Results page rendering unchanged
- ✅ Export/share functionality unchanged

## Setup Instructions

1. **Get API Key (Free)**
   ```
   Visit: https://aistudio.google.com/app/apikey
   Click: Create API Key
   Copy: AIza... key
   ```

2. **Configure App**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your Google API key
   ```

3. **Run**
   ```bash
   npm run dev
   # App ready at http://localhost:3000
   ```

## Deployment

Update environment variable in your deployment platform:
- **Vercel:** Settings → Environment Variables → `GOOGLE_API_KEY`
- **Self-hosted:** Set `GOOGLE_API_KEY` in your environment

## Why Gemini?

- Free API with generous usage tier
- No payment required to start
- Same quality output as Claude
- Vision capabilities for image analysis
- Easy API integration
