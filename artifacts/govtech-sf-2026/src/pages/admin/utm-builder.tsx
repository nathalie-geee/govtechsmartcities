import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, Check, Link2, AlertCircle } from "lucide-react";

function normalizeUtm(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, "_");
}

const PRESET_SOURCES = ["linkedin", "twitter", "facebook", "instagram", "newsletter", "email", "partner", "google"];
const PRESET_MEDIUMS = ["social", "email", "cpc", "banner", "referral", "qr_code"];

export default function AdminUtmBuilder() {
  const [destination, setDestination] = useState("https://govtechsmartcities.com/");
  const [source, setSource] = useState("");
  const [medium, setMedium] = useState("");
  const [campaign, setCampaign] = useState("");
  const [content, setContent] = useState("");
  const [term, setTerm] = useState("");
  const [copied, setCopied] = useState(false);
  const [showErrors, setShowErrors] = useState(false);

  const errors = useMemo(() => {
    const list: string[] = [];
    const dest = destination.trim();
    if (!dest) {
      list.push("Destination URL is required.");
    } else {
      try {
        const u = new URL(dest);
        if (!["http:", "https:"].includes(u.protocol)) throw new Error();
      } catch {
        list.push("Destination URL must be a valid link starting with https:// or http://");
      }
    }
    if (!source.trim()) list.push("UTM source is required (where the link is shared, e.g. linkedin).");
    if (!medium.trim()) list.push("UTM medium is required (the type of channel, e.g. social).");
    if (!campaign.trim()) list.push("UTM campaign is required (the campaign name, e.g. early_bird_2026).");
    return list;
  }, [destination, source, medium, campaign]);

  const generatedUrl = useMemo(() => {
    if (errors.length > 0) return "";
    try {
      const url = new URL(destination.trim());
      url.searchParams.set("utm_source", normalizeUtm(source));
      url.searchParams.set("utm_medium", normalizeUtm(medium));
      url.searchParams.set("utm_campaign", normalizeUtm(campaign));
      if (content.trim()) url.searchParams.set("utm_content", normalizeUtm(content));
      if (term.trim()) url.searchParams.set("utm_term", normalizeUtm(term));
      return url.toString();
    } catch {
      return "";
    }
  }, [destination, source, medium, campaign, content, term, errors]);

  const handleCopy = async () => {
    if (!generatedUrl) {
      setShowErrors(true);
      return;
    }
    try {
      await navigator.clipboard.writeText(generatedUrl);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = generatedUrl;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#0A1F44]">UTM Link Builder</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Build trackable links for marketing campaigns. UTM values are automatically lowercased and
          spaces become underscores, so your analytics stay clean and consistent.
        </p>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Link2 size={16} className="text-primary" /> Link details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="utm-destination">
              Destination URL <span className="text-red-500">*</span>
            </Label>
            <Input
              id="utm-destination"
              type="url"
              placeholder="https://govtechsmartcities.com/"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">The page people land on when they click the link.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label htmlFor="utm-source">
                UTM source <span className="text-red-500">*</span>
              </Label>
              <Input
                id="utm-source"
                placeholder="e.g. linkedin"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                list="utm-source-presets"
              />
              <datalist id="utm-source-presets">
                {PRESET_SOURCES.map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
              <p className="text-xs text-muted-foreground">Where the link is shared.</p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="utm-medium">
                UTM medium <span className="text-red-500">*</span>
              </Label>
              <Input
                id="utm-medium"
                placeholder="e.g. social"
                value={medium}
                onChange={(e) => setMedium(e.target.value)}
                list="utm-medium-presets"
              />
              <datalist id="utm-medium-presets">
                {PRESET_MEDIUMS.map((m) => (
                  <option key={m} value={m} />
                ))}
              </datalist>
              <p className="text-xs text-muted-foreground">The type of channel.</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="utm-campaign">
              UTM campaign <span className="text-red-500">*</span>
            </Label>
            <Input
              id="utm-campaign"
              placeholder="e.g. early bird 2026"
              value={campaign}
              onChange={(e) => setCampaign(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">The campaign this link belongs to.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <Label htmlFor="utm-content">UTM content (optional)</Label>
              <Input
                id="utm-content"
                placeholder="e.g. hero banner"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">Distinguish different ads or placements.</p>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="utm-term">UTM term (optional)</Label>
              <Input
                id="utm-term"
                placeholder="e.g. smart cities"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">Paid search keywords, if any.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {showErrors && errors.length > 0 && (
        <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl p-4 mb-6 text-sm text-red-700">
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <ul className="space-y-1">
            {errors.map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <Card className="border-primary/30 bg-primary/5">
        <CardHeader>
          <CardTitle className="text-base">Generated tracking URL</CardTitle>
        </CardHeader>
        <CardContent>
          {generatedUrl ? (
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <code className="flex-1 bg-white border border-border rounded-lg px-4 py-3 text-sm text-[#0A1F44] break-all">
                {generatedUrl}
              </code>
              <Button onClick={handleCopy} className="shrink-0 gap-2">
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? "Copied!" : "Copy URL"}
              </Button>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
              <p className="flex-1 text-sm text-muted-foreground">
                Fill in the required fields above and your tracking link will appear here.
              </p>
              <Button onClick={handleCopy} variant="outline" className="shrink-0 gap-2">
                <Copy size={16} /> Copy URL
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
