import { ALLOWED_MIME_TYPES, MAX_FILE_SIZE } from "./utils";

// Magic bytes for image validation (server-side MIME sniffing)
const MAGIC_BYTES: Record<string, number[][]> = {
  "image/png": [[0x89, 0x50, 0x4e, 0x47]],
  "image/jpeg": [
    [0xff, 0xd8, 0xff],
  ],
  "image/webp": [[0x52, 0x49, 0x46, 0x46]], // RIFF....WEBP
};

export function validateMagicBytes(
  buffer: ArrayBuffer,
  claimedMime: string
): boolean {
  const bytes = new Uint8Array(buffer.slice(0, 12));

  const signatures = MAGIC_BYTES[claimedMime];
  if (!signatures) return false;

  return signatures.some((sig) =>
    sig.every((byte, idx) => bytes[idx] === byte)
  );
}

export function validateServerSideFile(
  buffer: Buffer,
  mimeType: string,
  size: number
): { valid: boolean; error?: string } {
  if (!ALLOWED_MIME_TYPES.includes(mimeType)) {
    return { valid: false, error: "Invalid file type." };
  }

  if (size > MAX_FILE_SIZE) {
    return { valid: false, error: "File too large." };
  }

  // Validate magic bytes
  const bytes = buffer.slice(0, 12);

  const isPng =
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47;

  const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;

  const isWebp =
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50;

  if (mimeType === "image/png" && !isPng) {
    return { valid: false, error: "File content does not match claimed type." };
  }
  if ((mimeType === "image/jpeg" || mimeType === "image/jpg") && !isJpeg) {
    return { valid: false, error: "File content does not match claimed type." };
  }
  if (mimeType === "image/webp" && !isWebp) {
    return { valid: false, error: "File content does not match claimed type." };
  }

  return { valid: true };
}

// Rate limiting store (in-memory for MVP; replace with Redis in production)
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(
  identifier: string,
  maxRequests: number = 5,
  windowMs: number = 60_000
): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const entry = rateLimitStore.get(identifier);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(identifier, {
      count: 1,
      resetAt: now + windowMs,
    });
    return { allowed: true, remaining: maxRequests - 1 };
  }

  if (entry.count >= maxRequests) {
    return { allowed: false, remaining: 0 };
  }

  entry.count++;
  return { allowed: true, remaining: maxRequests - entry.count };
}

export function getClientIdentifier(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const real = request.headers.get("x-real-ip");
  return forwarded?.split(",")[0]?.trim() || real || "unknown";
}

export function sanitizeInput(input: string, maxLength = 500): string {
  return input
    .replace(/[<>'"]/g, "")
    .trim()
    .substring(0, maxLength);
}
