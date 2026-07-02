---
name: Sponsor file uploads & CSV exports
description: How sponsor logo/brand-guidelines uploads and admin CSV exports are wired on the GovTech conference app, plus the residual security caveat.
---

# Sponsor uploads (presigned-URL flow)

Client (`sponsorship.tsx`) requests a signed PUT URL, uploads bytes directly to GCS, then submits the sponsorship payload carrying the returned `objectPath`. Bytes never pass through Express. Admin downloads stream via an admin-gated route that resolves `/objects/...` under the private dir.

**Key convention:** `sponsor-uploads/<company-slug>/<kind>-<timestamp>-<filename>`, kind = `logo` | `brand-guidelines`.

## Residual security caveat (do not assume it's fully solved)
The request-url endpoint is **public** (the sponsorship form is anonymous). It has per-IP rate limiting + declared size (15MB) / extension checks, but:
- **The GCS signing helper here cannot bind a max byte size into the signed PUT** — the size limit only validates the *client-declared* `size`, not the actual upload. A determined client can PUT arbitrary bytes to a minted URL.
- **Uploads happen before the DB insert**, so abandoned/failed submissions leave **orphaned objects**. No cleanup job exists.
- Stronger fixes if this ever matters: bind uploads to a short-lived server intent token / draft record, add CAPTCHA for anonymous traffic, and a scheduled sweep of unreferenced objects.

**Why:** flagged in code review; recorded so a future session doesn't re-treat this as "fully hardened."

# CSV exports are column-complete by construction
Both export routes derive headers from Drizzle `getTableColumns(...)` + shared `toCsv()` helper. **Adding a DB column auto-includes it in the export** — never hand-maintain a header list. When a form field is "missing from the export," the real gap is almost always that the column isn't being persisted (the sponsorship form historically collected ~35 fields but only saved ~12), not the export code.
