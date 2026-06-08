import { NextRequest, NextResponse } from "next/server";
import { analyzeDesign } from "@/lib/ai";
import {
  checkRateLimit,
  getClientIdentifier,
  validateServerSideFile,
} from "@/lib/security";
import { ALLOWED_MIME_TYPES } from "@/lib/utils";
import { DesignType, RoastMode } from "@/types";

export const maxDuration = 60;

export async function POST(request: NextRequest) {
  try {
    // Verify API key is configured
    if (!process.env.GOOGLE_API_KEY) {
      console.error("GOOGLE_API_KEY environment variable is not set");
      return NextResponse.json(
        { error: "Server configuration error. Please contact support." },
        { status: 500 }
      );
    }

    // Rate limiting: 5 analyses per minute per IP
    const identifier = getClientIdentifier(request);
    const rateLimit = checkRateLimit(identifier, 5, 60_000);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment before trying again." },
        {
          status: 429,
          headers: { "Retry-After": "60" },
        }
      );
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const designType = formData.get("designType") as DesignType | null;
    const roastMode = formData.get("roastMode") as RoastMode | null;

    // Validate required fields
    if (!file || !designType || !roastMode) {
      return NextResponse.json(
        { error: "Missing required fields: file, designType, roastMode" },
        { status: 400 }
      );
    }

    // Validate design type
    const validDesignTypes: DesignType[] = [
      "website", "mobile-app", "poster", "branding",
      "social-media", "presentation", "packaging", "other",
    ];
    if (!validDesignTypes.includes(designType)) {
      return NextResponse.json(
        { error: "Invalid design type" },
        { status: 400 }
      );
    }

    // Validate roast mode
    const validRoastModes: RoastMode[] = ["mentor", "creative-director", "roast"];
    if (!validRoastModes.includes(roastMode)) {
      return NextResponse.json(
        { error: "Invalid roast mode" },
        { status: 400 }
      );
    }

    // Validate MIME type declared by client
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Only PNG, JPG, JPEG, and WEBP are allowed." },
        { status: 400 }
      );
    }

    // Read file buffer and validate server-side
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const validation = validateServerSideFile(buffer, file.type, file.size);
    if (!validation.valid) {
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Convert to base64 for AI analysis (image stays in memory, never persisted)
    const base64 = buffer.toString("base64");
    const base64SizeMB = (base64.length / (1024 * 1024)).toFixed(2);

    // Run AI analysis
    console.log(`[API] Image file: ${file.name} (${file.size} bytes, ${file.type})`);
    console.log(`[API] Base64 size: ${base64SizeMB} MB`);
    console.log(`[API] Starting analysis for ${designType} in ${roastMode} mode`);

    const result = await analyzeDesign(base64, file.type, designType, roastMode);
    console.log(`[API] Analysis complete, score: ${result.overallScore}`);
    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : JSON.stringify(error);
    console.error("[API] Analysis error:", errorMsg);
    console.error("[API] Full error:", error);

    // Never leak internal error details to client, but log for debugging
    return NextResponse.json(
      { error: "Analysis failed. Please try again." },
      { status: 500 }
    );
  }
}
