import { Router, type IRouter, type Request, type Response } from "express";
import { z } from "zod/v4";
import { ObjectStorageService, ObjectNotFoundError } from "../lib/objectStorage";
import { requireAdmin } from "../middlewares/adminAuth";

const router: IRouter = Router();
const objectStorageService = new ObjectStorageService();

const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15 MB

const ALLOWED_EXTENSIONS: Record<"logo" | "brand-guidelines", string[]> = {
  logo: ["png", "jpg", "jpeg", "svg", "webp", "gif"],
  "brand-guidelines": ["pdf", "png", "jpg", "jpeg", "svg", "webp", "zip", "ai", "eps"],
};

const requestUploadSchema = z.object({
  company: z.string().min(1).max(200),
  kind: z.enum(["logo", "brand-guidelines"]),
  name: z.string().min(1).max(300),
  contentType: z.string().min(1).max(200).optional(),
  size: z
    .number()
    .int()
    .positive()
    .max(MAX_FILE_SIZE, `File exceeds the ${MAX_FILE_SIZE / (1024 * 1024)}MB limit`)
    .optional(),
});

// Simple in-memory per-IP rate limiter for the public upload-URL endpoint.
// Caps how many signed PUT URLs a single client can mint, limiting the
// low-cost automated abuse / bucket-filling vector for an unauthenticated route.
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const RATE_LIMIT_MAX = 20; // requests per window per IP
const uploadHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (uploadHits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  hits.push(now);
  uploadHits.set(ip, hits);
  if (uploadHits.size > 5000) {
    // Bound memory: drop entries whose most recent hit is outside the window.
    for (const [key, times] of uploadHits) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) uploadHits.delete(key);
    }
  }
  return hits.length > RATE_LIMIT_MAX;
}

function extensionOf(name: string): string {
  const parts = name.split(".");
  return parts.length > 1 ? parts.pop()!.toLowerCase().replace(/[^a-z0-9]/g, "") : "";
}

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "unknown-company"
  );
}

function sanitizeFileName(name: string): string {
  const parts = name.split(".");
  const ext = parts.length > 1 ? "." + parts.pop()!.toLowerCase().replace(/[^a-z0-9]/g, "") : "";
  const base = parts
    .join(".")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return `${base || "file"}${ext}`;
}

/**
 * POST /storage/sponsor-uploads/request-url
 *
 * Public endpoint used by the sponsorship form to get a presigned upload URL.
 * Files are organized under sponsor-uploads/<company-slug>/ so they are easy
 * to identify by company. The client uploads the file bytes directly to GCS
 * via the returned presigned URL, then stores the returned objectPath.
 */
router.post("/storage/sponsor-uploads/request-url", async (req: Request, res: Response) => {
  if (isRateLimited(req.ip ?? "unknown")) {
    res.status(429).json({ error: "Too many upload requests. Please try again later." });
    return;
  }
  const parsed = requestUploadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
    return;
  }
  const { company, kind, name } = parsed.data;
  const ext = extensionOf(name);
  if (!ALLOWED_EXTENSIONS[kind].includes(ext)) {
    res.status(400).json({
      error: `Unsupported file type ".${ext}". Allowed for ${kind}: ${ALLOWED_EXTENSIONS[kind].join(", ")}`,
    });
    return;
  }
  try {
    const key = `sponsor-uploads/${slugify(company)}/${kind}-${Date.now()}-${sanitizeFileName(name)}`;
    const { uploadURL, objectPath } = await objectStorageService.getUploadURLForKey(key);
    res.json({ uploadURL, objectPath });
  } catch (error) {
    req.log.error({ err: error }, "Error generating sponsor upload URL");
    res.status(500).json({ error: "Failed to generate upload URL" });
  }
});

const REGISTRATION_ALLOWED_EXTENSIONS: Record<"logo" | "photo", string[]> = {
  logo: ["png", "jpg", "jpeg", "svg", "webp", "gif"],
  photo: ["png", "jpg", "jpeg", "webp", "gif"],
};

const registrationUploadSchema = z.object({
  organization: z.string().min(1).max(200),
  kind: z.enum(["logo", "photo"]),
  name: z.string().min(1).max(300),
  contentType: z.string().min(1).max(200).optional(),
  size: z
    .number()
    .int()
    .positive()
    .max(MAX_FILE_SIZE, `File exceeds the ${MAX_FILE_SIZE / (1024 * 1024)}MB limit`)
    .optional(),
});

/**
 * POST /storage/registration-uploads/request-url
 *
 * Public endpoint used by the pre-registration form to get a presigned upload
 * URL for a logo (vendor booth, pitch, community partner) or photo (workshop).
 * Files are organized under registration-uploads/<org-slug>/.
 */
router.post("/storage/registration-uploads/request-url", async (req: Request, res: Response) => {
  if (isRateLimited(req.ip ?? "unknown")) {
    res.status(429).json({ error: "Too many upload requests. Please try again later." });
    return;
  }
  const parsed = registrationUploadSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid data", details: parsed.error.issues });
    return;
  }
  const { organization, kind, name } = parsed.data;
  const ext = extensionOf(name);
  if (!REGISTRATION_ALLOWED_EXTENSIONS[kind].includes(ext)) {
    res.status(400).json({
      error: `Unsupported file type ".${ext}". Allowed for ${kind}: ${REGISTRATION_ALLOWED_EXTENSIONS[kind].join(", ")}`,
    });
    return;
  }
  try {
    const key = `registration-uploads/${slugify(organization)}/${kind}-${Date.now()}-${sanitizeFileName(name)}`;
    const { uploadURL, objectPath } = await objectStorageService.getUploadURLForKey(key);
    res.json({ uploadURL, objectPath });
  } catch (error) {
    req.log.error({ err: error }, "Error generating registration upload URL");
    res.status(500).json({ error: "Failed to generate upload URL" });
  }
});

/**
 * GET /admin/sponsor-file?path=/objects/sponsor-uploads/...
 *
 * Admin-only streaming download of an uploaded sponsor file.
 */
router.get("/admin/sponsor-file", requireAdmin, async (req: Request, res: Response) => {
  const objectPath = typeof req.query["path"] === "string" ? req.query["path"] : "";
  if (!objectPath.startsWith("/objects/")) {
    res.status(400).json({ error: "Invalid object path" });
    return;
  }
  try {
    const file = await objectStorageService.getObjectEntityFile(objectPath);
    const [metadata] = await file.getMetadata();
    const downloadName = objectPath.split("/").pop() || "download";
    res.setHeader("Content-Type", (metadata.contentType as string) || "application/octet-stream");
    if (metadata.size) res.setHeader("Content-Length", String(metadata.size));
    res.setHeader("Content-Disposition", `attachment; filename="${downloadName}"`);
    file
      .createReadStream()
      .on("error", (err) => {
        req.log.error({ err }, "Error streaming sponsor file");
        if (!res.headersSent) res.status(500).end();
      })
      .pipe(res);
  } catch (error) {
    if (error instanceof ObjectNotFoundError) {
      res.status(404).json({ error: "File not found" });
      return;
    }
    req.log.error({ err: error }, "Error downloading sponsor file");
    res.status(500).json({ error: "Failed to download file" });
  }
});

export default router;
