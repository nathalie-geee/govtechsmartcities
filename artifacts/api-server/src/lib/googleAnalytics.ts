// Server-side Google Analytics Data API (GA4) client.
// Credentials come from env vars only and are never sent to the client:
//   GA_SERVICE_ACCOUNT_JSON - full JSON key of a Google service account with
//                             Viewer access on the GA4 property
//   GA4_PROPERTY_ID         - numeric GA4 property id (e.g. "123456789")

import { BetaAnalyticsDataClient } from "@google-analytics/data";

let cachedClient: BetaAnalyticsDataClient | null = null;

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
  let credentials: { client_email: string; private_key: string };
  try {
    credentials = JSON.parse(raw);
  } catch {
    throw new Error("GA_SERVICE_ACCOUNT_JSON is not valid JSON");
  }
  cachedClient = new BetaAnalyticsDataClient({
    credentials: {
      client_email: credentials.client_email,
      private_key: credentials.private_key,
    },
  });
  return cachedClient;
}
