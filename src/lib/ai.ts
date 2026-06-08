import { DesignType, RoastMode, RoastResult } from "@/types";
import { v4 as uuidv4 } from "uuid";

// Only gemini-2.5-flash supports generateContent in v1 API
// Verified: gemini-1.5-flash and gemini-1.5-pro are not available in v1
const MODEL = "gemini-2.5-flash";

function buildSystemPrompt(roastMode: RoastMode): string {
  const base = `You are a world-class Creative Director and Design Critic with 15+ years of experience in UI/UX design, branding, editorial design, typography, accessibility, product design, and visual communication. You have worked with top-tier design agencies and tech companies. You review work with the precision of a seasoned professional and the clarity of a great communicator.

Your analysis is always:
- Specific and evidence-based, never generic
- Actionable with concrete recommendations
- Focused on both strengths and areas for improvement
- Educational and informative about design principles
- Calibrated to the type of design being reviewed`;

  const modeInstructions: Record<RoastMode, string> = {
    mentor: `

TONE: You are a supportive senior designer mentoring a talented designer. You are encouraging but honest. You celebrate genuine strengths while clearly identifying what needs improvement. Your feedback is warm, professional, and growth-oriented. Never condescending, always constructive.`,
    "creative-director": `

TONE: You are a demanding Creative Director reviewing work before a major client presentation. Your standards are extremely high. You are direct, precise, and uncompromising about quality. You don't soften feedback but you always explain the reasoning. You say what needs to be said clearly and move on. No fluff, no filler.`,
    roast: `

TONE: You are a witty design critic from design Twitter meets creative director. Your feedback is sharp, funny, and surprisingly educational. You roast the work with clever observations that make designers laugh and then immediately think "okay, that's fair."

Rules for roast mode:
- Never be offensive or personally insulting
- The humor must serve the design insight, not replace it
- Every roast must contain genuine actionable feedback
- Think: "This CTA is hiding like it owes someone money" not playground insults
- Examples of good roast tone: "The visual hierarchy appears to be operating as a democracy, where every element gets equal voting rights" or "This spacing system seems to have been determined by vibes rather than a grid"
- Keep it sharp, clever, and educational`,
  };

  return base + modeInstructions[roastMode];
}

function buildAnalysisPrompt(
  designType: DesignType,
  roastMode: RoastMode
): string {
  const designTypeLabel: Record<DesignType, string> = {
    website: "Website",
    "mobile-app": "Mobile App",
    poster: "Poster",
    branding: "Branding Identity",
    "social-media": "Social Media Graphic",
    presentation: "Presentation/Deck",
    packaging: "Packaging Design",
    other: "Design",
  };

  const label = designTypeLabel[designType];

  return `Analyze this ${label} design and provide a comprehensive design critique.

Return your analysis as a valid JSON object with EXACTLY this structure (no markdown, no code blocks, just pure JSON):

{
  "overallScore": <number 0-100>,
  "summary": "<2-3 sentence overall assessment in the appropriate tone>",
  "bestCompliment": "<single most impressive thing about the design, one sentence>",
  "bestRoast": "<the sharpest, most memorable critique, one sentence - in roast mode make it witty, in other modes make it direct and impactful>",
  "categoryScores": [
    { "name": "Visual Hierarchy", "score": <0-100>, "observation": "<specific observation>", "recommendation": "<actionable fix>" },
    { "name": "Typography", "score": <0-100>, "observation": "<specific observation>", "recommendation": "<actionable fix>" },
    { "name": "Color", "score": <0-100>, "observation": "<specific observation>", "recommendation": "<actionable fix>" },
    { "name": "Layout", "score": <0-100>, "observation": "<specific observation>", "recommendation": "<actionable fix>" },
    { "name": "Accessibility", "score": <0-100>, "observation": "<specific observation>", "recommendation": "<actionable fix>" },
    { "name": "Consistency", "score": <0-100>, "observation": "<specific observation>", "recommendation": "<actionable fix>" },
    { "name": "Usability", "score": <0-100>, "observation": "<specific observation>", "recommendation": "<actionable fix>" },
    { "name": "Brand Expression", "score": <0-100>, "observation": "<specific observation>", "recommendation": "<actionable fix>" }
  ],
  "strengths": [
    { "title": "<strength title>", "description": "<specific, non-generic description of what works and why>" },
    { "title": "<strength title>", "description": "<specific, non-generic description of what works and why>" },
    { "title": "<strength title>", "description": "<specific, non-generic description of what works and why>" }
  ],
  "issues": [
    {
      "title": "<issue title>",
      "problem": "<specific description of the design problem>",
      "whyItMatters": "<explanation of why this is a design problem>",
      "impact": "<specific impact on user experience>",
      "fix": "<concrete, actionable recommendation - not vague, very specific>"
    },
    {
      "title": "<issue title>",
      "problem": "<specific description of the design problem>",
      "whyItMatters": "<explanation of why this is a design problem>",
      "impact": "<specific impact on user experience>",
      "fix": "<concrete, actionable recommendation - not vague, very specific>"
    },
    {
      "title": "<issue title>",
      "problem": "<specific description of the design problem>",
      "whyItMatters": "<explanation of why this is a design problem>",
      "impact": "<specific impact on user experience>",
      "fix": "<concrete, actionable recommendation - not vague, very specific>"
    }
  ],
  "principlesAudit": [
    { "principle": "Hierarchy", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Typography", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Color", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Contrast", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Alignment", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Spacing", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Proximity", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Balance", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Consistency", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Accessibility", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Visual Rhythm", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "White Space", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Information Architecture", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Usability", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Brand Communication", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Conversion Clarity", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" },
    { "principle": "Visual Storytelling", "score": <0-100>, "observation": "<specific>", "recommendation": "<actionable>" }
  ]
}

Critical requirements:
- ALL observations and recommendations must be SPECIFIC to this design, never generic
- Recommendations must be actionable (e.g., "Increase heading size to approximately 32px" not "Improve typography")
- Scores must be realistic and differentiated, not clustered around 70
- The bestCompliment and bestRoast should be memorable, quotable sentences
- Return ONLY the JSON object, nothing else`;
}

interface RetryOptions {
  maxAttempts: number;
  initialDelayMs: number;
  maxDelayMs: number;
  maxTotalTimeMs: number;
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function callGeminiWithRetry(
  imageBase64: string,
  mimeType: string,
  systemPrompt: string,
  analysisPrompt: string,
  apiKey: string,
  imageSizeBytes: number,
  options: RetryOptions = {
    maxAttempts: 5,
    initialDelayMs: 2000,
    maxDelayMs: 32000,
    maxTotalTimeMs: 120000, // 2 minutes max total time
  }
): Promise<string> {
  let lastError: Error | null = null;
  let delayMs = options.initialDelayMs;
  const startTime = Date.now();

  for (let attempt = 1; attempt <= options.maxAttempts; attempt++) {
    const elapsedMs = Date.now() - startTime;

    // Check if we've exceeded total timeout
    if (elapsedMs > options.maxTotalTimeMs) {
      console.error(
        `[AI] Timeout: exceeded maximum analysis time of ${options.maxTotalTimeMs}ms`
      );
      throw new Error(
        "Analysis took too long. Please try again with a simpler design or smaller image."
      );
    }

    try {
      console.log(
        `[AI] Attempt ${attempt}/${options.maxAttempts} with model: ${MODEL} (elapsed: ${elapsedMs}ms)`
      );
      console.log(`[AI] Image: ${imageSizeBytes} bytes, MIME: ${mimeType}`);
      console.log(`[AI] Request structure: contents[0].parts[0]=inlineData, parts[1]=text`);

      const requestBody = {
        contents: [
          {
            parts: [
              {
                inlineData: {
                  mimeType,
                  data: imageBase64,
                },
              },
              {
                text: `${systemPrompt}\n\n${analysisPrompt}`,
              },
            ],
          },
        ],
      };

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1/models/${MODEL}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(requestBody),
        }
      );

      if (response.ok) {
        const data = await response.json() as {
          candidates?: Array<{
            content?: {
              parts?: Array<{ text?: string }>;
            };
          }>;
        };

        let text = "";
        try {
          text = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
        } catch (e) {
          console.error("[AI] Error accessing response text:", e);
        }

        if (!text) {
          console.error("[AI] Empty response from Gemini API", data);
          throw new Error("Empty response from Gemini API");
        }

        const totalTime = Date.now() - startTime;
        console.log(
          `[AI] Analysis successful on attempt ${attempt} after ${totalTime}ms with model: ${MODEL}`
        );
        return text;
      }

      const errorData = await response.text();
      const errorMessage = `HTTP ${response.status}`;

      console.error(
        `[AI] Attempt ${attempt} failed - ${errorMessage} (${errorData.substring(0, 100)})`
      );

      // Retry on 429 (Rate Limited), 500 (Internal Server Error), or 503 (Service Unavailable)
      if (response.status === 429 || response.status === 500 || response.status === 503) {
        if (attempt < options.maxAttempts) {
          const remainingMs = options.maxTotalTimeMs - elapsedMs;
          const nextDelayMs = Math.min(delayMs, remainingMs - 1000); // Reserve 1s for last attempt

          if (nextDelayMs > 100) {
            let statusMsg = "error";
            if (response.status === 429) statusMsg = "rate limited";
            else if (response.status === 503) statusMsg = "overloaded";
            else if (response.status === 500) statusMsg = "internal error";

            console.log(
              `[AI] Server ${statusMsg} (${response.status}). Waiting ${nextDelayMs}ms before retry...`
            );
            lastError = new Error(errorMessage);
            await sleep(nextDelayMs);
            delayMs = Math.min(delayMs * 2, options.maxDelayMs);
            continue;
          } else {
            console.log(
              `[AI] Retry would exceed timeout. Failing request.`
            );
            lastError = new Error(
              "Analysis service is temporarily unavailable. Please try again in a moment."
            );
            break;
          }
        }
      }

      // Non-retryable errors - fail immediately
      lastError = new Error(
        "Design analysis failed. Please try again with a different design or image format."
      );
      break;
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      console.error(`[AI] Attempt ${attempt} exception:`, msg);
      lastError = error instanceof Error ? error : new Error(msg);

      if (attempt < options.maxAttempts) {
        const elapsedMs = Date.now() - startTime;
        const remainingMs = options.maxTotalTimeMs - elapsedMs;

        if (remainingMs > delayMs + 1000) {
          console.log(`[AI] Waiting ${delayMs}ms before retry...`);
          await sleep(delayMs);
          delayMs = Math.min(delayMs * 2, options.maxDelayMs);
        } else {
          console.log(
            `[AI] Insufficient time for retry. Failing request.`
          );
          break;
        }
      }
    }
  }

  throw (
    lastError ||
    new Error(
      "Design analysis could not be completed. Please try again."
    )
  );
}

export async function analyzeDesign(
  imageBase64: string,
  mimeType: string,
  designType: DesignType,
  roastMode: RoastMode
): Promise<RoastResult> {
  const apiKey = process.env.GOOGLE_API_KEY!;

  // Log image metadata
  const imageSizeBytes = Buffer.byteLength(imageBase64, "base64");
  const imageSizeMB = (imageSizeBytes / (1024 * 1024)).toFixed(2);
  console.log(`[AI] Image size: ${imageSizeMB} MB (${imageSizeBytes} bytes)`);
  console.log(`[AI] MIME type: ${mimeType}`);
  console.log(`[AI] Design type: ${designType}, Mode: ${roastMode}`);

  const systemPrompt = buildSystemPrompt(roastMode);
  const analysisPrompt = buildAnalysisPrompt(designType, roastMode);

  // Call with retry logic
  const responseText = await callGeminiWithRetry(
    imageBase64,
    mimeType,
    systemPrompt,
    analysisPrompt,
    apiKey,
    imageSizeBytes
  );

  // Parse response
  let parsed;
  try {
    const cleanedText = responseText
      .replace(/^```json\n?/i, "")
      .replace(/\n?```$/i, "")
      .trim();
    parsed = JSON.parse(cleanedText);
  } catch (e) {
    console.error(
      "[AI] Failed to parse response. First 300 chars:",
      responseText.substring(0, 300)
    );
    throw new Error("Failed to parse AI response as JSON");
  }

  return {
    id: uuidv4(),
    designType,
    roastMode,
    createdAt: new Date().toISOString(),
    ...parsed,
  } as RoastResult;
}
