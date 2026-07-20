import { Router } from "express";
import { z } from "zod/v4";
import { requireAdmin } from "../middlewares/adminAuth";
import { createRateLimiter } from "../lib/rateLimit";
import {
  getAnalyticsClient,
  getPropertyId,
  isAnalyticsConfigured,
} from "../lib/googleAnalytics";

const router = Router();

// Admin-only endpoint, but still rate limited: GA API quota is finite and
// each dashboard load fires several reports.
const limiter = createRateLimiter(60_000, 30);

const KEY_EVENTS = [
  "registration_click",
  "sponsor_inquiry",
  "newsletter_signup",
  "contact_submission",
] as const;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const FILTER_RE = /^[\w .@/&+-]{1,100}$/;

const querySchema = z
  .object({
    startDate: z.string().regex(DATE_RE),
    endDate: z.string().regex(DATE_RE),
    source: z.string().regex(FILTER_RE).optional(),
    medium: z.string().regex(FILTER_RE).optional(),
    campaign: z.string().regex(FILTER_RE).optional(),
  })
  .refine((q) => q.startDate <= q.endDate, { message: "startDate must be before endDate" })
  .refine(
    (q) => {
      const ms = new Date(q.endDate).getTime() - new Date(q.startDate).getTime();
      return ms <= 400 * 24 * 60 * 60 * 1000;
    },
    { message: "Date range too large (max ~13 months)" },
  );

type Filters = { source?: string; medium?: string; campaign?: string };

function buildDimensionFilter(filters: Filters) {
  const expressions: object[] = [];
  if (filters.source) {
    expressions.push({
      filter: { fieldName: "sessionSource", stringFilter: { value: filters.source, matchType: "EXACT", caseSensitive: false } },
    });
  }
  if (filters.medium) {
    expressions.push({
      filter: { fieldName: "sessionMedium", stringFilter: { value: filters.medium, matchType: "EXACT", caseSensitive: false } },
    });
  }
  if (filters.campaign) {
    expressions.push({
      filter: { fieldName: "sessionCampaignName", stringFilter: { value: filters.campaign, matchType: "EXACT", caseSensitive: false } },
    });
  }
  if (expressions.length === 0) return undefined;
  if (expressions.length === 1) return expressions[0];
  return { andGroup: { expressions } };
}

function withEventFilter(base: object | undefined) {
  const eventExpr = {
    filter: { fieldName: "eventName", inListFilter: { values: [...KEY_EVENTS] } },
  };
  if (!base) return eventExpr;
  return { andGroup: { expressions: [base, eventExpr] } };
}

function previousRange(startDate: string, endDate: string) {
  const start = new Date(`${startDate}T00:00:00Z`);
  const end = new Date(`${endDate}T00:00:00Z`);
  const days = Math.round((end.getTime() - start.getTime()) / 86_400_000) + 1;
  const prevEnd = new Date(start.getTime() - 86_400_000);
  const prevStart = new Date(prevEnd.getTime() - (days - 1) * 86_400_000);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { startDate: fmt(prevStart), endDate: fmt(prevEnd) };
}

interface TableRow {
  dimensions: string[];
  metrics: number[];
}

function rowsToTable(rows: TableRow[] | undefined): TableRow[] {
  return rows ?? [];
}

async function runReport(opts: {
  dateRanges: { startDate: string; endDate: string }[];
  dimensions?: string[];
  metrics: string[];
  dimensionFilter?: object;
  limit?: number;
  orderDesc?: string;
}): Promise<{ byRange: TableRow[][] }> {
  const client = getAnalyticsClient();

  // Run each date range as its own single-range report. GA4's multi-range
  // response shape (implicit dateRange dimension) is easy to mis-parse, so we
  // keep parsing unambiguous at the cost of one extra API call per comparison.
  const runOne = async (range: { startDate: string; endDate: string }): Promise<TableRow[]> => {
    const [response] = await client.runReport({
      property: getPropertyId(),
      dateRanges: [range],
      dimensions: (opts.dimensions ?? []).map((name) => ({ name })),
      metrics: opts.metrics.map((name) => ({ name })),
      ...(opts.dimensionFilter ? { dimensionFilter: opts.dimensionFilter as never } : {}),
      limit: opts.limit ?? 10,
      ...(opts.orderDesc
        ? { orderBys: [{ metric: { metricName: opts.orderDesc }, desc: true }] }
        : {}),
    });
    return (response.rows ?? []).map((row) => ({
      dimensions: (row.dimensionValues ?? []).map((d) => d.value ?? ""),
      metrics: (row.metricValues ?? []).map((m) => Number(m.value ?? 0)),
    }));
  };

  const byRange = await Promise.all(opts.dateRanges.map(runOne));
  return { byRange };
}

router.get("/admin/analytics", requireAdmin, async (req, res) => {
  const ip = req.ip ?? "unknown";
  if (limiter.isRateLimited(ip)) {
    return res.status(429).json({ error: "Too many requests. Try again in a minute." });
  }

  if (!isAnalyticsConfigured()) {
    return res.json({ configured: false });
  }

  const parsed = querySchema.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid query", details: parsed.error.issues });
  }
  const { startDate, endDate, source, medium, campaign } = parsed.data;
  const filters: Filters = {};
  if (source) filters.source = source;
  if (medium) filters.medium = medium;
  if (campaign) filters.campaign = campaign;
  const dimFilter = buildDimensionFilter(filters);
  const prev = previousRange(startDate, endDate);
  const bothRanges = [{ startDate, endDate }, prev];
  const currentOnly = [{ startDate, endDate }];

  try {
    const [
      totals,
      keyEventTotals,
      bySourceMedium,
      byCampaign,
      keyEventsByCampaign,
      landingPages,
      topEvents,
      byCountry,
      byDevice,
    ] = await Promise.all([
      // Cards: users / sessions / views, current + previous period
      runReport({
        dateRanges: bothRanges,
        metrics: ["activeUsers", "sessions", "screenPageViews"],
        ...(dimFilter ? { dimensionFilter: dimFilter } : {}),
      }),
      // Cards: key event counts, current + previous period
      runReport({
        dateRanges: bothRanges,
        dimensions: ["eventName"],
        metrics: ["eventCount"],
        dimensionFilter: withEventFilter(dimFilter),
        limit: 50,
      }),
      runReport({
        dateRanges: currentOnly,
        dimensions: ["sessionSource", "sessionMedium"],
        metrics: ["sessions", "activeUsers"],
        ...(dimFilter ? { dimensionFilter: dimFilter } : {}),
        orderDesc: "sessions",
      }),
      runReport({
        dateRanges: currentOnly,
        dimensions: ["sessionCampaignName"],
        metrics: ["activeUsers", "sessions"],
        ...(dimFilter ? { dimensionFilter: dimFilter } : {}),
        orderDesc: "activeUsers",
      }),
      runReport({
        dateRanges: currentOnly,
        dimensions: ["sessionCampaignName", "eventName"],
        metrics: ["eventCount"],
        dimensionFilter: withEventFilter(dimFilter),
        orderDesc: "eventCount",
        limit: 25,
      }),
      runReport({
        dateRanges: currentOnly,
        dimensions: ["landingPage"],
        metrics: ["sessions", "activeUsers"],
        ...(dimFilter ? { dimensionFilter: dimFilter } : {}),
        orderDesc: "sessions",
      }),
      runReport({
        dateRanges: currentOnly,
        dimensions: ["eventName"],
        metrics: ["eventCount"],
        ...(dimFilter ? { dimensionFilter: dimFilter } : {}),
        orderDesc: "eventCount",
      }),
      runReport({
        dateRanges: currentOnly,
        dimensions: ["country"],
        metrics: ["activeUsers"],
        ...(dimFilter ? { dimensionFilter: dimFilter } : {}),
        orderDesc: "activeUsers",
      }),
      runReport({
        dateRanges: currentOnly,
        dimensions: ["deviceCategory"],
        metrics: ["activeUsers"],
        ...(dimFilter ? { dimensionFilter: dimFilter } : {}),
        orderDesc: "activeUsers",
      }),
    ]);

    const sumEvents = (rows: TableRow[], eventName: string) =>
      rows.filter((r) => r.dimensions[0] === eventName).reduce((acc, r) => acc + (r.metrics[0] ?? 0), 0);

    const cardsForRange = (idx: number) => {
      const totalRow = totals.byRange[idx]?.[0];
      const events = keyEventTotals.byRange[idx] ?? [];
      return {
        activeUsers: totalRow?.metrics[0] ?? 0,
        sessions: totalRow?.metrics[1] ?? 0,
        views: totalRow?.metrics[2] ?? 0,
        registrationClicks: sumEvents(events, "registration_click"),
        sponsorInquiries: sumEvents(events, "sponsor_inquiry"),
        newsletterSignups: sumEvents(events, "newsletter_signup"),
        contactSubmissions: sumEvents(events, "contact_submission"),
      };
    };

    return res.json({
      configured: true,
      dateRange: { startDate, endDate },
      previousRange: prev,
      current: cardsForRange(0),
      previous: cardsForRange(1),
      tables: {
        sessionsBySourceMedium: rowsToTable(bySourceMedium.byRange[0]),
        usersByCampaign: rowsToTable(byCampaign.byRange[0]),
        keyEventsByCampaign: rowsToTable(keyEventsByCampaign.byRange[0]),
        topLandingPages: rowsToTable(landingPages.byRange[0]),
        topEvents: rowsToTable(topEvents.byRange[0]),
        usersByCountry: rowsToTable(byCountry.byRange[0]),
        usersByDevice: rowsToTable(byDevice.byRange[0]),
      },
    });
  } catch (err) {
    req.log.error({ err }, "GA Data API request failed");
    return res.status(502).json({
      error:
        "Could not fetch data from Google Analytics. Check that the service account has access to the GA4 property and that the property ID is correct.",
    });
  }
});

export default router;
