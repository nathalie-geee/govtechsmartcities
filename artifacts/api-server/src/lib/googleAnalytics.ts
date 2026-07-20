// Server-side Google Analytics Data API (GA4) client.
// Credentials come from env vars only and are never sent to the client:
//   GA_SERVICE_ACCOUNT_JSON - full JSON key of a Google service account with
//                             Viewer access on the GA4 property
//   GA4_PROPERTY_ID         - numeric GA4 property id (e.g. "123456789")

import { BetaAnalyticsDataClient } from "@google-analytics/data";

let cachedClient: BetaAnalyticsDataClient | null = null;

// Users sometimes paste the key file with extra surrounding text (e.g. the
// gtag <script> snippet before it). Be forgiving: if the raw value isn't
// valid JSON, extract the service-account object embedded within it.
function parseServiceAccountJson(raw: string): { client_email: string; private_key: string } {
  const candidates: string[] = [raw.trim()];
  const marker = raw.indexOf("service_account");
  if (marker >= 0) {
    const start = raw.lastIndexOf("{", marker);
    const end = raw.lastIndexOf("}");
    if (start >= 0 && end > start) candidates.push(raw.slice(start, end + 1));
  }
  for (const candidate of candidates) {
    try {
      const parsed = JSON.parse(candidate) as { client_email?: string; private_key?: string };
      if (parsed.client_email && parsed.private_key) {
        return { client_email: parsed.client_email, private_key: parsed.private_key };
      }
    } catch {
      // try next candidate
    }
  }
  throw new Error(
    "GA_SERVICE_ACCOUNT_JSON does not contain a valid service account key (expected JSON with client_email and private_key)",
  );
}

export function isAnalyticsConfigured(): boolean {
  return Boolean(process.env["GA_SERVICE_ACCOUNT_JSON"] && process.env["GA4_PROPERTY_ID"]);
}

export function getPropertyId(): string {
  const id = (process.env["GA4_PROPERTY_ID"] ?? "").trim().replace(/^properties\//, "");
  return `properties/${id}`;
}

export function getAnalyticsClient(): BetaAnalyticsDataClient {
  if (cachedClient) return cachedClient;
  const raw = process.env["GA_SERVICE_ACCOUNT_JSON"];
  if (!raw) throw new Error("GA_SERVICE_ACCOUNT_JSON is not configured");
  const credentials = parseServiceAccountJson(raw);
  cachedClient = new BetaAnalyticsDataClient({
    credentials: {
      client_email: credentials.client_email,
      private_key: credentials.private_key,
    },
  });
  return cachedClient;
}
