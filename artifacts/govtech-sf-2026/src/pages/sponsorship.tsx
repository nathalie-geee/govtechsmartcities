import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import {
  Check, X, Star, Zap, Sprout, Lightbulb, Link2, Users, Building2,
  Award, ChevronDown, ChevronUp, ArrowRight, ArrowLeft,
} from "lucide-react";

const tiers = [
  {
    id: "cognitive-visionary",
    name: "Cognitive Visionary",
    price: "$100,000+",
    color: "from-[#0A1F44] to-[#005A9E]",
    accent: "#3FAE49",
    icon: Star,
    tagline: "The pinnacle of global visibility",
    benefits: {
      "Main Stage Keynote": true,
      "Exclusive Fireside Chat": true,
      "Premium Island Booth (6x6m)": true,
      "Delegate Passes": "25",
      "VIP Reception Seats": "10",
      "Logo on All Event Materials": "Tier 1 Prominence",
      "Website Logo Placement": "Homepage Hero",
      "Email Marketing": "Dedicated Blast",
      "Social Media Posts": "8 Posts",
      "Press Release Mention": "Named Partner",
      "Annual Report Recognition": true,
      "Private Roundtable Hosting": true,
      "Gala Dinner Table": "Full Table (10)",
      "Pre-Event Networking Dinner": true,
      "Hackathon Title Sponsorship": "Optional Add-On",
      "Session Track Sponsorship": "1 Full Track",
      "Video Wall Branding": true,
      "Mobile App Banner": "Premium",
      "Delegate Bag Insert": true,
      "Post-Event Data Report": true,
    },
  },
  {
    id: "catalyst-accelerator",
    name: "Catalyst Accelerator",
    price: "$50,000+",
    color: "from-[#005A9E] to-[#008C95]",
    accent: "#3FAE49",
    icon: Zap,
    tagline: "Accelerate your sector leadership",
    benefits: {
      "Main Stage Keynote": false,
      "Exclusive Fireside Chat": true,
      "Premium Island Booth (6x6m)": false,
      "Delegate Passes": "15",
      "VIP Reception Seats": "6",
      "Logo on All Event Materials": "Tier 2 Prominence",
      "Website Logo Placement": "Sponsors Page Hero",
      "Email Marketing": "Co-Featured",
      "Social Media Posts": "6 Posts",
      "Press Release Mention": "Listed",
      "Annual Report Recognition": true,
      "Private Roundtable Hosting": true,
      "Gala Dinner Table": "Half Table (5)",
      "Pre-Event Networking Dinner": true,
      "Hackathon Title Sponsorship": "Optional Add-On",
      "Session Track Sponsorship": "1 Session",
      "Video Wall Branding": true,
      "Mobile App Banner": "Standard",
      "Delegate Bag Insert": true,
      "Post-Event Data Report": true,
    },
  },
  {
    id: "intelligence-cultivator",
    name: "Intelligence Cultivator",
    price: "$25,000+",
    color: "from-[#008C95] to-[#3FAE49]",
    accent: "#3FAE49",
    icon: Lightbulb,
    tagline: "Cultivate lasting connections",
    benefits: {
      "Main Stage Keynote": false,
      "Exclusive Fireside Chat": false,
      "Premium Island Booth (6x6m)": false,
      "Delegate Passes": "10",
      "VIP Reception Seats": "4",
      "Logo on All Event Materials": "Tier 3 Prominence",
      "Website Logo Placement": "Sponsors Page",
      "Email Marketing": "Mentioned",
      "Social Media Posts": "4 Posts",
      "Press Release Mention": "Listed",
      "Annual Report Recognition": true,
      "Private Roundtable Hosting": false,
      "Gala Dinner Table": "4 Seats",
      "Pre-Event Networking Dinner": false,
      "Hackathon Title Sponsorship": "Optional Add-On",
      "Session Track Sponsorship": false,
      "Video Wall Branding": true,
      "Mobile App Banner": "Standard",
      "Delegate Bag Insert": true,
      "Post-Event Data Report": false,
    },
  },
  {
    id: "innovation-pioneer",
    name: "Innovation Pioneer",
    price: "$10,000+",
    color: "from-[#3FAE49] to-[#8CC63F]",
    accent: "#0A1F44",
    icon: Sprout,
    tagline: "Pioneer the conversation",
    benefits: {
      "Main Stage Keynote": false,
      "Exclusive Fireside Chat": false,
      "Premium Island Booth (6x6m)": false,
      "Delegate Passes": "5",
      "VIP Reception Seats": "2",
      "Logo on All Event Materials": "Tier 4",
      "Website Logo Placement": "Sponsors Page",
      "Email Marketing": false,
      "Social Media Posts": "2 Posts",
      "Press Release Mention": false,
      "Annual Report Recognition": true,
      "Private Roundtable Hosting": false,
      "Gala Dinner Table": "2 Seats",
      "Pre-Event Networking Dinner": false,
      "Hackathon Title Sponsorship": false,
      "Session Track Sponsorship": false,
      "Video Wall Branding": false,
      "Mobile App Banner": false,
      "Delegate Bag Insert": true,
      "Post-Event Data Report": false,
    },
  },
  {
    id: "civic-connector",
    name: "Civic Connector",
    price: "$5,000+",
    color: "from-[#8CC63F] to-[#3FAE49]",
    accent: "#0A1F44",
    icon: Link2,
    tagline: "Connect with civic innovators",
    benefits: {
      "Main Stage Keynote": false,
      "Exclusive Fireside Chat": false,
      "Premium Island Booth (6x6m)": false,
      "Delegate Passes": "2",
      "VIP Reception Seats": false,
      "Logo on All Event Materials": "Footer",
      "Website Logo Placement": "Sponsors Page",
      "Email Marketing": false,
      "Social Media Posts": "1 Post",
      "Press Release Mention": false,
      "Annual Report Recognition": false,
      "Private Roundtable Hosting": false,
      "Gala Dinner Table": false,
      "Pre-Event Networking Dinner": false,
      "Hackathon Title Sponsorship": false,
      "Session Track Sponsorship": false,
      "Video Wall Branding": false,
      "Mobile App Banner": false,
      "Delegate Bag Insert": false,
      "Post-Event Data Report": false,
    },
  },
];

const matrixRows = [
  "Main Stage Keynote",
  "Exclusive Fireside Chat",
  "Premium Island Booth (6x6m)",
  "Delegate Passes",
  "VIP Reception Seats",
  "Logo on All Event Materials",
  "Website Logo Placement",
  "Email Marketing",
  "Social Media Posts",
  "Press Release Mention",
  "Annual Report Recognition",
  "Private Roundtable Hosting",
  "Gala Dinner Table",
  "Pre-Event Networking Dinner",
  "Hackathon Title Sponsorship",
  "Session Track Sponsorship",
  "Video Wall Branding",
  "Mobile App Banner",
  "Delegate Bag Insert",
  "Post-Event Data Report",
];

const formSchema = z.object({
  companyName: z.string().min(2, "Company/Organization name is required"),
  website: z.string().optional().transform(v => {
    if (!v) return "";
    if (!/^https?:\/\//i.test(v)) return `https://${v}`;
    return v;
  }),
  industry: z.string().min(1, "Industry is required"),
  hqLocation: z.string().min(2, "Headquarters location is required"),
  companyDescription: z.string().max(700, "Please keep to approximately 100 words").optional(),
  primaryContactName: z.string().min(2, "Full name is required"),
  primaryContactTitle: z.string().min(1, "Title is required"),
  primaryContactEmail: z.string().email("Valid email is required"),
  primaryContactPhone: z.string().min(7, "Phone number is required"),
  mailingAddress: z.string().min(5, "Mailing address is required"),
  sponsorshipTier: z.string().min(1, "Please select a sponsorship tier"),
  customAmount: z.string().optional(),
  hackathonSponsor: z.boolean().default(false),
  vipReceptionSponsor: z.boolean().default(false),
  pitchSponsor: z.boolean().default(false),
  linkedinUrl: z.string().optional(),
  socialMediaHandles: z.string().optional(),
  preferredCompanyDescription: z.string().optional(),
  primaryAttendeeNames: z.string().optional(),
  vipReceptionAttendees: z.string().optional(),
  boothContact: z.string().optional(),
  marketingContact: z.string().optional(),
  financeContact: z.string().optional(),
  paymentMethod: z.enum(["ach", "wire", "credit_card"], { required_error: "Please select a payment method" }),
  apContactName: z.string().optional(),
  apContactEmail: z.string().optional(),
  apContactPhone: z.string().optional(),
  poNumber: z.string().optional(),
  authorizedRepName: z.string().min(2, "Authorized representative name is required"),
  authorizedRepTitle: z.string().min(1, "Title is required"),
  authorizedRepCompany: z.string().min(2, "Company name is required"),
  agreementDate: z.string().min(1, "Date is required"),
  digitalInitial: z.string().min(1, "Digital initial is required"),
  strategicPartnerDetails: z.string().optional(),
  certificationCheck: z.boolean().refine((v) => v === true, "You must certify authorization"),
});

type FormData = z.infer<typeof formSchema>;

const STEPS = [
  { label: "Organization", fields: ["companyName", "website", "industry", "hqLocation", "companyDescription"] },
  { label: "Contact",      fields: ["primaryContactName", "primaryContactTitle", "primaryContactEmail", "primaryContactPhone", "mailingAddress"] },
  { label: "Sponsorship",  fields: ["sponsorshipTier", "customAmount", "strategicPartnerDetails", "hackathonSponsor", "vipReceptionSponsor", "pitchSponsor"] },
  { label: "Branding",     fields: ["linkedinUrl", "socialMediaHandles", "preferredCompanyDescription"] },
  { label: "Attendees",    fields: ["primaryAttendeeNames", "vipReceptionAttendees", "boothContact", "marketingContact", "financeContact"] },
  { label: "Payment",      fields: ["paymentMethod", "apContactName", "apContactEmail", "apContactPhone", "poNumber"] },
  { label: "Agreement",    fields: ["authorizedRepName", "authorizedRepTitle", "authorizedRepCompany", "agreementDate", "digitalInitial", "certificationCheck"] },
];

function MatrixCell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto text-[#3FAE49]" size={18} />;
  if (value === false) return <X className="mx-auto text-gray-300" size={16} />;
  return <span className="text-xs font-semibold text-[#005A9E] text-center block">{value}</span>;
}

const EASE: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94];

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
    rotateY: dir > 0 ? 8 : -8,
  }),
  center: {
    x: 0,
    opacity: 1,
    rotateY: 0,
    transition: { duration: 0.35, ease: EASE },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
    rotateY: dir > 0 ? -8 : 8,
    transition: { duration: 0.25, ease: EASE },
  }),
};

export default function Sponsorship() {
  const { toast } = useToast();
  const [showMatrix, setShowMatrix] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [guidelinesFile, setGuidelinesFile] = useState<File | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const guidelinesInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      website: "",
      industry: "",
      hqLocation: "",
      companyDescription: "",
      primaryContactName: "",
      primaryContactTitle: "",
      primaryContactEmail: "",
      primaryContactPhone: "",
      mailingAddress: "",
      sponsorshipTier: "",
      customAmount: "",
      strategicPartnerDetails: "",
      hackathonSponsor: false,
      vipReceptionSponsor: false,
      pitchSponsor: false,
      linkedinUrl: "",
      socialMediaHandles: "",
      preferredCompanyDescription: "",
      primaryAttendeeNames: "",
      vipReceptionAttendees: "",
      boothContact: "",
      marketingContact: "",
      financeContact: "",
      paymentMethod: "ach",
      apContactName: "",
      apContactEmail: "",
      apContactPhone: "",
      poNumber: "",
      authorizedRepName: "",
      authorizedRepTitle: "",
      authorizedRepCompany: "",
      agreementDate: "",
      digitalInitial: "",
      certificationCheck: false,
    },
  });

  const selectedTier = form.watch("sponsorshipTier");

  async function goNext() {
    const fieldsToValidate = STEPS[currentStep].fields as (keyof FormData)[];
    const valid = await form.trigger(fieldsToValidate);
    if (!valid) return;
    setDirection(1);
    setCurrentStep((s) => s + 1);
  }

  function goBack() {
    setDirection(-1);
    setCurrentStep((s) => s - 1);
  }

  const [submitting, setSubmitting] = useState(false);

  const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

  async function uploadSponsorFile(
    base: string,
    company: string,
    kind: "logo" | "brand-guidelines",
    file: File,
  ): Promise<string> {
    if (file.size > MAX_UPLOAD_BYTES) {
      throw new Error(`"${file.name}" is larger than the 15MB limit.`);
    }
    const urlRes = await fetch(`${base}/api/storage/sponsor-uploads/request-url`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company, kind, name: file.name, contentType: file.type, size: file.size }),
    });
    if (!urlRes.ok) throw new Error("Could not get upload URL");
    const { uploadURL, objectPath } = (await urlRes.json()) as { uploadURL: string; objectPath: string };
    const putRes = await fetch(uploadURL, {
      method: "PUT",
      headers: { "Content-Type": file.type || "application/octet-stream" },
      body: file,
    });
    if (!putRes.ok) throw new Error("File upload failed");
    return objectPath;
  }

  async function onSubmit(values: FormData) {
    const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
    const additionalOpps: string[] = [];
    if (values.hackathonSponsor) additionalOpps.push("Hackathon Sponsor");
    if (values.vipReceptionSponsor) additionalOpps.push("VIP Reception Sponsor");
    if (values.pitchSponsor) additionalOpps.push("Pitch Competition Sponsor");

    setSubmitting(true);
    try {
      let logoObjectPath: string | undefined;
      let guidelinesObjectPath: string | undefined;
      try {
        if (logoFile) logoObjectPath = await uploadSponsorFile(BASE, values.companyName, "logo", logoFile);
        if (guidelinesFile) guidelinesObjectPath = await uploadSponsorFile(BASE, values.companyName, "brand-guidelines", guidelinesFile);
      } catch (err) {
        toast({
          title: "File upload failed",
          description: err instanceof Error ? err.message : "We couldn't upload your logo or brand guidelines. Please try again.",
          variant: "destructive",
        });
        setSubmitting(false);
        return;
      }

      const payload = {
        organizationName: values.companyName,
        website: values.website || undefined,
        industry: values.industry || undefined,
        hqLocation: values.hqLocation || undefined,
        companyDescription: values.companyDescription || undefined,
        contactName: values.primaryContactName,
        contactTitle: values.primaryContactTitle,
        contactEmail: values.primaryContactEmail,
        contactPhone: values.primaryContactPhone,
        mailingAddress: values.mailingAddress || undefined,
        selectedTier: values.sponsorshipTier,
        customAmount: values.customAmount || undefined,
        additionalOpportunities: additionalOpps.length ? additionalOpps : undefined,
        strategicPartnerDetails: values.strategicPartnerDetails || undefined,
        linkedinUrl: values.linkedinUrl || undefined,
        socialMediaHandles: values.socialMediaHandles || undefined,
        preferredCompanyDescription: values.preferredCompanyDescription || undefined,
        logoObjectPath,
        logoFileName: logoFile?.name || undefined,
        guidelinesObjectPath,
        guidelinesFileName: guidelinesFile?.name || undefined,
        primaryAttendeeNames: values.primaryAttendeeNames || undefined,
        vipReceptionAttendees: values.vipReceptionAttendees || undefined,
        boothContact: values.boothContact || undefined,
        marketingContact: values.marketingContact || undefined,
        financeContact: values.financeContact || undefined,
        paymentMethod: values.paymentMethod || undefined,
        apContactName: values.apContactName || undefined,
        apContactEmail: values.apContactEmail || undefined,
        apContactPhone: values.apContactPhone || undefined,
        poNumber: values.poNumber || undefined,
        authorizedRepName: values.authorizedRepName || undefined,
        authorizedRepTitle: values.authorizedRepTitle || undefined,
        authorizedRepCompany: values.authorizedRepCompany || undefined,
        agreementDate: values.agreementDate || undefined,
        digitalInitial: values.digitalInitial || undefined,
        certificationCheck: values.certificationCheck,
      };

      const res = await fetch(`${BASE}/api/sponsorships`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        toast({ title: "Submission failed", description: err.error ?? "Please try again.", variant: "destructive" });
        setSubmitting(false);
        return;
      }
      setSubmitted(true);
    } catch {
      toast({ title: "Network error", description: "Please check your connection and try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pt-24 pb-20 bg-white">

      {/* Hero */}
      <section className="bg-[#0A1F44] py-20 mb-0">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 bg-[#3FAE49]/20 border border-[#3FAE49]/40 text-[#8CC63F] px-4 py-2 rounded-full text-sm font-semibold mb-6 uppercase tracking-widest">
            <Award size={14} /> Sponsorship Opportunities
          </div>
          <h1 className="text-5xl md:text-6xl font-black font-serif text-white mb-6 leading-tight">
            Shape the Future of<br />
            <span className="text-[#3FAE49]">Government Technology</span>
          </h1>
          <p className="text-xl text-white/75 max-w-3xl mx-auto mb-10">
            GovTech SF 2026 brings together 1,500+ leaders from 60+ countries at the San Francisco War Memorial.
            Position your organization at the center of global civic innovation.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              { label: "Attendees", value: "1,500+" },
              { label: "Countries", value: "60+" },
              { label: "Sessions", value: "80+" },
              { label: "Media Reach", value: "2M+" },
            ].map((stat) => (
              <div key={stat.label} className="bg-white/10 rounded-xl p-4 text-center border border-white/10">
                <div className="text-3xl font-black text-[#3FAE49]">{stat.value}</div>
                <div className="text-white/70 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Sponsor */}
      <section className="bg-slate-50 py-16 border-b border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <h2 className="text-3xl font-black font-serif text-[#0A1F44] text-center mb-12">Why Sponsor GovTech SF 2026?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Building2, title: "Unmatched Government Access", desc: "Direct engagement with elected officials, agency directors, and policy-makers from federal, state, and municipal governments across six continents." },
              { icon: Zap, title: "Innovation Credibility", desc: "Align your brand with the most forward-thinking conference on AI, smart cities, and digital public infrastructure — at the birthplace of the United Nations Charter." },
              { icon: Users, title: "Qualified Decision-Makers", desc: "75% of attendees hold C-suite, Director, or VP titles. Every connection you make has direct procurement or policy authority." },
              { icon: Star, title: "Global Media Exposure", desc: "Extensive press coverage, social media reach of 2M+, and inclusion in all pre- and post-event publications and digital campaigns." },
              { icon: Lightbulb, title: "Thought Leadership Platform", desc: "Premium speaking opportunities, moderated panels, and workshop facilitation to showcase your expertise and solutions." },
              { icon: Link2, title: "Partnership Ecosystem", desc: "The GovTech SF network extends beyond the event — sponsored organizations gain year-round visibility in our digital community and publications." },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-border shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#0A1F44] flex items-center justify-center mb-4">
                  <item.icon size={22} className="text-[#3FAE49]" />
                </div>
                <h3 className="font-bold text-[#0A1F44] text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black font-serif text-[#0A1F44] mb-4">Sponsorship Tiers</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Each tier is designed to maximize your impact and visibility at GovTech SF 2026. Contact us to discuss custom partnership opportunities.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {tiers.slice(0, 3).map((tier) => (
              <div key={tier.id} className="rounded-2xl overflow-hidden border border-border shadow-md flex flex-col" data-testid={`card-tier-${tier.id}`}>
                <div className={`bg-gradient-to-br ${tier.color} p-6 text-white`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                      <tier.icon size={20} className="text-white" />
                    </div>
                    <div>
                      <div className="font-black text-lg leading-tight">{tier.name}</div>
                      <div className="text-white/70 text-xs">{tier.tagline}</div>
                    </div>
                  </div>
                  <div className="text-3xl font-black">{tier.price}</div>
                </div>
                <div className="bg-white flex-1 p-5">
                  <ul className="space-y-3">
                    {[
                      ["Delegate Passes", tier.benefits["Delegate Passes"]],
                      ["VIP Reception Seats", tier.benefits["VIP Reception Seats"]],
                      ["Speaking Opportunity", tier.id === "cognitive-visionary" ? "Keynote + Fireside" : tier.id === "catalyst-accelerator" ? "Fireside Chat" : "Panel Slot"],
                      ["Exhibition Booth", tier.id === "cognitive-visionary" ? "Island 6×6m" : tier.id === "catalyst-accelerator" ? "Premium 6×3m" : "Standard 3×3m"],
                      ["Gala Dinner", tier.benefits["Gala Dinner Table"]],
                      ["Social Media Posts", tier.benefits["Social Media Posts"]],
                      ["Logo Placement", tier.benefits["Logo on All Event Materials"]],
                    ].map(([label, val]) => (
                      <li key={label as string} className="flex items-start justify-between gap-2 text-sm border-b border-border/40 pb-2 last:border-0">
                        <span className="text-muted-foreground">{label as string}</span>
                        {val === false ? (
                          <X size={14} className="text-gray-300 shrink-0 mt-0.5" />
                        ) : (
                          <span className="font-semibold text-[#0A1F44] text-right">{val as string}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tiers.slice(3).map((tier) => (
              <div key={tier.id} className="rounded-2xl overflow-hidden border border-border shadow-sm flex flex-row" data-testid={`card-tier-${tier.id}`}>
                <div className={`bg-gradient-to-br ${tier.color} p-5 text-white min-w-[160px] flex flex-col justify-center`}>
                  <div className="flex items-center gap-2 mb-2">
                    <tier.icon size={18} className="text-white" />
                    <div className="font-black text-base leading-tight">{tier.name}</div>
                  </div>
                  <div className="text-2xl font-black">{tier.price}</div>
                  <div className="text-white/70 text-xs mt-1">{tier.tagline}</div>
                </div>
                <div className="bg-white flex-1 p-5">
                  <ul className="space-y-2">
                    {[
                      ["Delegate Passes", tier.benefits["Delegate Passes"]],
                      ["VIP Reception Seats", tier.benefits["VIP Reception Seats"]],
                      ["Logo Placement", tier.benefits["Logo on All Event Materials"]],
                      ["Social Media Posts", tier.benefits["Social Media Posts"]],
                      ["Delegate Bag Insert", tier.benefits["Delegate Bag Insert"]],
                    ].map(([label, val]) => (
                      <li key={label as string} className="flex items-center justify-between gap-2 text-sm">
                        <span className="text-muted-foreground">{label as string}</span>
                        {val === true ? (
                          <Check size={14} className="text-[#3FAE49]" />
                        ) : val === false ? (
                          <X size={14} className="text-gray-300" />
                        ) : (
                          <span className="font-semibold text-[#0A1F44]">{val as string}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            <div className="rounded-2xl border border-dashed border-[#005A9E] bg-[#005A9E]/5 p-6 flex flex-col justify-center items-center text-center">
              <div className="w-12 h-12 rounded-full bg-[#005A9E]/10 flex items-center justify-center mb-3">
                <Star size={22} className="text-[#005A9E]" />
              </div>
              <div className="font-black text-[#0A1F44] text-lg mb-1">Strategic Partner</div>
              <div className="text-muted-foreground text-sm mb-3">Custom partnership aligned with your strategic objectives. Tailored benefits, co-branding, and exclusive access.</div>
              <div className="text-[#005A9E] font-semibold text-sm">Contact us for custom pricing</div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefit Matrix Toggle */}
      <section className="py-8 bg-slate-50 border-t border-b border-border">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <button
            className="w-full flex items-center justify-between bg-white border border-border rounded-xl px-6 py-4 hover:bg-slate-50 transition-colors"
            onClick={() => setShowMatrix(!showMatrix)}
            data-testid="button-toggle-matrix"
          >
            <span className="font-bold text-[#0A1F44] text-lg">Full Sponsorship Benefit Matrix</span>
            {showMatrix ? <ChevronUp size={20} className="text-[#005A9E]" /> : <ChevronDown size={20} className="text-[#005A9E]" />}
          </button>
          {showMatrix && (
            <div className="mt-4 overflow-x-auto rounded-xl border border-border bg-white shadow-sm">
              <table className="w-full text-sm min-w-[700px]">
                <thead>
                  <tr className="bg-[#0A1F44] text-white">
                    <th className="text-left px-4 py-3 font-semibold w-48 rounded-tl-xl">Benefit</th>
                    {tiers.map((t) => (
                      <th key={t.id} className="px-3 py-3 font-semibold text-center text-xs last:rounded-tr-xl">{t.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {matrixRows.map((row, i) => (
                    <tr key={row} className={i % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-4 py-2.5 text-foreground font-medium">{row}</td>
                      {tiers.map((t) => (
                        <td key={t.id} className="px-3 py-2.5 text-center">
                          <MatrixCell value={t.benefits[row as keyof typeof t.benefits]} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Additional Opportunities */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <h2 className="text-3xl font-black font-serif text-[#0A1F44] text-center mb-4">Additional Sponsorship Opportunities</h2>
          <p className="text-muted-foreground text-center mb-10 max-w-2xl mx-auto">Enhance your sponsorship with targeted add-ons that put your brand in front of exactly the right audience.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Hackathon Sponsor", desc: "Title sponsor of the GovTech Hackathon. Brand your challenge, award the prizes, and connect with the next generation of civic innovators. Includes dedicated stage time and branding throughout the hackathon space.", icon: Zap, price: "Contact for pricing" },
              { title: "VIP Reception Sponsor", desc: "Exclusive sponsor of the pre-conference VIP reception. Network in an intimate setting with ministers, mayors, and C-suite executives. Full branding, welcome remarks, and 10 additional VIP guest passes.", icon: Star, price: "Contact for pricing" },
              { title: "Pitch Sponsor", desc: "Sponsor the GovTech Startup Pitch Competition. Brand the stage, sit on the judging panel, and be first to discover breakthrough civic tech solutions before they scale.", icon: Lightbulb, price: "Contact for pricing" },
            ].map((opp) => (
              <div key={opp.title} className="rounded-2xl border border-border p-6 bg-white hover:shadow-md transition-shadow" data-testid={`card-opportunity-${opp.title.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0A1F44] to-[#005A9E] flex items-center justify-center mb-4">
                  <opp.icon size={22} className="text-[#3FAE49]" />
                </div>
                <h3 className="font-bold text-[#0A1F44] text-lg mb-2">{opp.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{opp.desc}</p>
                <div className="text-[#005A9E] font-semibold text-sm">{opp.price}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multi-step Registration Form */}
      <section id="register" className="py-16 bg-[#0A1F44]">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black font-serif text-white mb-4">Sponsor Registration Form</h2>
            <p className="text-white/70 max-w-xl mx-auto">Complete this form to register as a sponsor. Our team will follow up within 2 business days.</p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-12 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#3FAE49]/10 flex items-center justify-center mx-auto mb-6">
                <Check size={40} className="text-[#3FAE49]" />
              </div>
              <h3 className="text-2xl font-black font-serif text-[#0A1F44] mb-3">Application Submitted!</h3>
              <p className="text-muted-foreground max-w-sm mx-auto">Our sponsorship team will review your application and contact you within 2 business days.</p>
            </motion.div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)}>

                {/* Progress bar */}
                <div className="mb-8">
                  <div className="flex justify-between mb-2">
                    {STEPS.map((step, i) => (
                      <div key={step.label} className="flex flex-col items-center gap-1">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                            i < currentStep
                              ? "bg-[#3FAE49] text-white"
                              : i === currentStep
                              ? "bg-white text-[#0A1F44] ring-2 ring-white/50"
                              : "bg-white/20 text-white/50"
                          }`}
                        >
                          {i < currentStep ? <Check size={14} /> : i + 1}
                        </div>
                        <span className={`text-xs font-medium hidden sm:block transition-colors ${i === currentStep ? "text-white" : "text-white/40"}`}>
                          {step.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="relative h-1.5 bg-white/20 rounded-full mt-1">
                    <motion.div
                      className="absolute left-0 top-0 h-full bg-[#3FAE49] rounded-full"
                      animate={{ width: `${(currentStep / (STEPS.length - 1)) * 100}%` }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    />
                  </div>
                </div>

                {/* Sliding step panels */}
                <div className="overflow-hidden" style={{ perspective: "1000px" }}>
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={currentStep}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      className="bg-white rounded-2xl p-6 md:p-8 space-y-6"
                    >
                      {/* Step header */}
                      <div className="flex items-center gap-3 border-b border-border pb-4">
                        <div className="w-8 h-8 rounded-full bg-[#0A1F44] text-white flex items-center justify-center font-bold text-sm">
                          {currentStep + 1}
                        </div>
                        <h3 className="text-xl font-bold text-[#0A1F44]">
                          {["Organization Information", "Primary Contact", "Sponsorship Selection", "Branding Information", "Attendee Information", "Payment Information", "Agreement & Authorization"][currentStep]}
                        </h3>
                      </div>

                      {/* Step 0: Organization */}
                      {currentStep === 0 && (
                        <>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="companyName" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Company / Organization Name <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="Acme Corporation" {...field} data-testid="input-company-name" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="website" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Website</FormLabel>
                                <FormControl><Input placeholder="https://www.example.com" {...field} data-testid="input-website" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="industry" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Industry <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="e.g. GovTech, FinTech, AI, Civic Innovation" {...field} data-testid="input-industry" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="hqLocation" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Headquarters Location <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="City, State/Province, Country" {...field} data-testid="input-hq-location" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                          </div>
                          <FormField control={form.control} name="companyDescription" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Company Description <span className="text-muted-foreground font-normal">(~100 words — for use in media and event materials)</span></FormLabel>
                              <FormControl><Textarea rows={4} placeholder="Brief description of your organization's mission, products, and impact..." {...field} data-testid="textarea-company-description" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </>
                      )}

                      {/* Step 1: Primary Contact */}
                      {currentStep === 1 && (
                        <>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="primaryContactName" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Full Name <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="Jane Smith" {...field} data-testid="input-primary-name" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="primaryContactTitle" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Title <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="Chief Partnerships Officer" {...field} data-testid="input-primary-title" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="primaryContactEmail" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Email <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input type="email" placeholder="jane@example.com" {...field} data-testid="input-primary-email" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="primaryContactPhone" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Phone <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="+1 (415) 000-0000" {...field} data-testid="input-primary-phone" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                          </div>
                          <FormField control={form.control} name="mailingAddress" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Mailing Address <span className="text-red-500">*</span></FormLabel>
                              <FormControl><Textarea rows={2} placeholder="Street, City, State, ZIP, Country" {...field} data-testid="textarea-mailing-address" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </>
                      )}

                      {/* Step 2: Sponsorship Selection */}
                      {currentStep === 2 && (
                        <>
                          <FormField control={form.control} name="sponsorshipTier" render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <RadioGroup onValueChange={field.onChange} value={field.value} className="space-y-3" data-testid="radiogroup-sponsorship-tier">
                                  {[
                                    { value: "cognitive-visionary", label: "Cognitive Visionary", price: "$100,000+" },
                                    { value: "catalyst-accelerator", label: "Catalyst Accelerator", price: "$50,000+" },
                                    { value: "intelligence-cultivator", label: "Intelligence Cultivator", price: "$25,000+" },
                                    { value: "innovation-pioneer", label: "Innovation Pioneer", price: "$10,000+" },
                                    { value: "civic-connector", label: "Civic Connector", price: "$5,000+" },
                                  ].map((option) => (
                                    <label key={option.value} className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${field.value === option.value ? "border-[#005A9E] bg-[#005A9E]/5 shadow-sm" : "border-border hover:border-[#005A9E]/40"}`} data-testid={`radio-tier-${option.value}`}>
                                      <RadioGroupItem value={option.value} className="shrink-0" />
                                      <div className="flex-1 font-semibold text-[#0A1F44]">{option.label}</div>
                                      <div className="font-bold text-[#005A9E] text-sm">{option.price}</div>
                                    </label>
                                  ))}

                                  <div>
                                    <label className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${field.value === "strategic-partner" ? "border-[#005A9E] bg-[#005A9E]/5 shadow-sm" : "border-border hover:border-[#005A9E]/40"}`} data-testid="radio-tier-strategic-partner">
                                      <RadioGroupItem value="strategic-partner" className="shrink-0" />
                                      <div className="flex-1 font-semibold text-[#0A1F44]">Strategic Partner</div>
                                      <div className="font-bold text-[#005A9E] text-sm">Custom</div>
                                    </label>
                                    {field.value === "strategic-partner" && (
                                      <div className="mt-3 ml-2">
                                        <FormField control={form.control} name="strategicPartnerDetails" render={({ field: detailField }) => (
                                          <FormItem>
                                            <FormLabel className="text-sm text-[#0A1F44]">Describe your proposed partnership</FormLabel>
                                            <FormControl>
                                              <Textarea rows={4} placeholder="Please describe your organization's strategic objectives..." {...detailField} data-testid="textarea-strategic-partner-details" />
                                            </FormControl>
                                            <FormMessage />
                                          </FormItem>
                                        )} />
                                      </div>
                                    )}
                                  </div>

                                  <div>
                                    <label className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all ${field.value === "custom" ? "border-[#005A9E] bg-[#005A9E]/5 shadow-sm" : "border-border hover:border-[#005A9E]/40"}`} data-testid="radio-tier-custom">
                                      <RadioGroupItem value="custom" className="shrink-0" />
                                      <div className="flex-1 font-semibold text-[#0A1F44]">Custom Sponsorship</div>
                                      <div className="font-bold text-[#005A9E] text-sm">Custom Amount</div>
                                    </label>
                                    {field.value === "custom" && (
                                      <div className="mt-3 ml-2">
                                        <FormField control={form.control} name="customAmount" render={({ field: amtField }) => (
                                          <FormItem>
                                            <FormLabel>Custom Sponsorship Amount</FormLabel>
                                            <FormControl><Input placeholder="$" {...amtField} data-testid="input-custom-amount" /></FormControl>
                                            <FormMessage />
                                          </FormItem>
                                        )} />
                                      </div>
                                    )}
                                  </div>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />

                          <div className="border-t border-border pt-6">
                            <div className="flex items-center gap-2 mb-4">
                              <h4 className="font-bold text-[#0A1F44]">Additional Opportunities</h4>
                              <span className="text-sm text-muted-foreground">(Check all that apply)</span>
                            </div>
                            <div className="space-y-3">
                              {([
                                { name: "hackathonSponsor", label: "Hackathon Sponsor", desc: "Title sponsor of the GovTech Hackathon" },
                                { name: "vipReceptionSponsor", label: "VIP Reception Sponsor", desc: "Exclusive sponsor of the VIP reception" },
                                { name: "pitchSponsor", label: "Pitch Sponsor", desc: "Sponsor the GovTech Startup Pitch Competition" },
                              ] as const).map((item) => (
                                <FormField key={item.name} control={form.control} name={item.name} render={({ field }) => (
                                  <FormItem className="flex items-start gap-3 p-4 rounded-xl border border-border hover:bg-slate-50 transition-colors">
                                    <FormControl>
                                      <Checkbox checked={field.value} onCheckedChange={field.onChange} data-testid={`checkbox-${item.name}`} />
                                    </FormControl>
                                    <div>
                                      <FormLabel className="font-semibold text-[#0A1F44] cursor-pointer">{item.label}</FormLabel>
                                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                                    </div>
                                  </FormItem>
                                )} />
                              ))}
                            </div>
                          </div>
                        </>
                      )}

                      {/* Step 3: Branding */}
                      {currentStep === 3 && (
                        <>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <label className="text-sm font-medium text-foreground block mb-2">Upload Logo</label>
                              <input
                                ref={logoInputRef}
                                type="file"
                                accept=".png,.svg,.eps,.jpg,.jpeg,.ai,.pdf"
                                className="hidden"
                                onChange={e => setLogoFile(e.target.files?.[0] ?? null)}
                              />
                              <div
                                onClick={() => logoInputRef.current?.click()}
                                className={`border-2 border-dashed rounded-xl p-6 text-center text-sm cursor-pointer transition-colors ${logoFile ? "border-[#3FAE49] bg-[#3FAE49]/5 text-foreground" : "border-border text-muted-foreground hover:border-[#005A9E]"}`}
                              >
                                {logoFile ? (
                                  <>
                                    <div className="font-semibold text-[#3FAE49] mb-1">✓ {logoFile.name}</div>
                                    <div className="text-xs text-muted-foreground">Click to change</div>
                                  </>
                                ) : (
                                  <>
                                    <div className="font-medium mb-1">Click to upload logo</div>
                                    <div className="text-xs">PNG, SVG, EPS, or AI recommended</div>
                                  </>
                                )}
                              </div>
                            </div>
                            <div>
                              <label className="text-sm font-medium text-foreground block mb-2">Upload Brand Guidelines</label>
                              <input
                                ref={guidelinesInputRef}
                                type="file"
                                accept=".pdf,.doc,.docx,.zip"
                                className="hidden"
                                onChange={e => setGuidelinesFile(e.target.files?.[0] ?? null)}
                              />
                              <div
                                onClick={() => guidelinesInputRef.current?.click()}
                                className={`border-2 border-dashed rounded-xl p-6 text-center text-sm cursor-pointer transition-colors ${guidelinesFile ? "border-[#3FAE49] bg-[#3FAE49]/5 text-foreground" : "border-border text-muted-foreground hover:border-[#005A9E]"}`}
                              >
                                {guidelinesFile ? (
                                  <>
                                    <div className="font-semibold text-[#3FAE49] mb-1">✓ {guidelinesFile.name}</div>
                                    <div className="text-xs text-muted-foreground">Click to change</div>
                                  </>
                                ) : (
                                  <>
                                    <div className="font-medium mb-1">Click to upload guidelines</div>
                                    <div className="text-xs">PDF, DOC, or ZIP preferred</div>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Files selected above will be referenced in your submission. You can also email assets directly to{" "}
                            <a href="mailto:govtechsmartcities@gmail.com" className="underline">govtechsmartcities@gmail.com</a>.
                          </p>
                          <FormField control={form.control} name="preferredCompanyDescription" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preferred Company Description <span className="text-muted-foreground font-normal">(for event programme)</span></FormLabel>
                              <FormControl><Textarea rows={3} placeholder="Short description as you'd like it to appear in official event materials..." {...field} data-testid="textarea-preferred-description" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="linkedinUrl" render={({ field }) => (
                              <FormItem>
                                <FormLabel>LinkedIn URL</FormLabel>
                                <FormControl><Input placeholder="https://linkedin.com/company/..." {...field} data-testid="input-linkedin" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="socialMediaHandles" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Social Media Handles</FormLabel>
                                <FormControl><Input placeholder="@handle (X, Instagram, Facebook...)" {...field} data-testid="input-social-handles" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                          </div>
                        </>
                      )}

                      {/* Step 4: Attendees */}
                      {currentStep === 4 && (
                        <>
                          <FormField control={form.control} name="primaryAttendeeNames" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Primary Attendee Names</FormLabel>
                              <FormControl><Textarea rows={2} placeholder="Full names of primary attendees (one per line)" {...field} data-testid="textarea-primary-attendees" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="vipReceptionAttendees" render={({ field }) => (
                            <FormItem>
                              <FormLabel>VIP Reception Attendees</FormLabel>
                              <FormControl><Textarea rows={2} placeholder="Names of attendees for the VIP Reception (if applicable)" {...field} data-testid="textarea-vip-attendees" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <div className="grid grid-cols-1 gap-6">
                            {([
                              { name: "boothContact", label: "Booth Contact", placeholder: "Name, email, telephone" },
                              { name: "marketingContact", label: "Marketing Contact", placeholder: "Name, email, telephone" },
                              { name: "financeContact", label: "Finance Contact", placeholder: "Name, email, telephone" },
                            ] as const).map((item) => (
                              <FormField key={item.name} control={form.control} name={item.name} render={({ field }) => (
                                <FormItem>
                                  <FormLabel>{item.label}</FormLabel>
                                  <FormControl><Input placeholder={item.placeholder} {...field} data-testid={`input-${item.name}`} /></FormControl>
                                  <FormMessage />
                                </FormItem>
                              )} />
                            ))}
                          </div>
                        </>
                      )}

                      {/* Step 5: Payment */}
                      {currentStep === 5 && (
                        <>
                          <div className="bg-slate-50 rounded-xl px-5 py-4 border border-border text-sm text-muted-foreground">
                            Payments made payable to: <strong className="text-foreground">Silicon Valley PropTech Association 501(c)3</strong> — EIN# 93-1824057.
                          </div>
                          <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-4 space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-amber-700 font-bold text-sm uppercase tracking-wide">Payment Deadline</span>
                              <span className="bg-amber-200 text-amber-800 font-black text-sm px-3 py-0.5 rounded-full">September 15, 2026</span>
                            </div>
                            <ul className="text-sm text-amber-800 space-y-1 list-disc list-inside">
                              <li>Sponsorship payment is due within 15 days of submitting this form.</li>
                              <li>All payments must be received by September 15, 2026 to be included in promotional material.</li>
                            </ul>
                          </div>
                          <FormField control={form.control} name="paymentMethod" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Preferred Payment Method <span className="text-red-500">*</span></FormLabel>
                              <FormControl>
                                <RadioGroup onValueChange={field.onChange} value={field.value} className="flex flex-wrap gap-4" data-testid="radiogroup-payment-method">
                                  {[
                                    { value: "ach", label: "ACH" },
                                    { value: "wire", label: "Wire Transfer" },
                                    { value: "credit_card", label: "Credit Card (+3.5% processing fee)" },
                                  ].map((opt) => (
                                    <label key={opt.value} className={`flex items-center gap-3 px-5 py-3 rounded-xl border cursor-pointer transition-all ${field.value === opt.value ? "border-[#005A9E] bg-[#005A9E]/5" : "border-border hover:border-[#005A9E]/40"}`} data-testid={`radio-payment-${opt.value}`}>
                                      <RadioGroupItem value={opt.value} />
                                      <span className="font-medium text-sm">{opt.label}</span>
                                    </label>
                                  ))}
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <FormField control={form.control} name="apContactName" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Accounts Payable Contact</FormLabel>
                                <FormControl><Input placeholder="Full name" {...field} data-testid="input-ap-name" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="apContactEmail" render={({ field }) => (
                              <FormItem>
                                <FormLabel>AP Email</FormLabel>
                                <FormControl><Input type="email" placeholder="ap@example.com" {...field} data-testid="input-ap-email" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="apContactPhone" render={({ field }) => (
                              <FormItem>
                                <FormLabel>AP Phone</FormLabel>
                                <FormControl><Input placeholder="+1 (415) 000-0000" {...field} data-testid="input-ap-phone" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                          </div>
                          <FormField control={form.control} name="poNumber" render={({ field }) => (
                            <FormItem>
                              <FormLabel>PO Number <span className="text-muted-foreground font-normal">(if applicable)</span></FormLabel>
                              <FormControl><Input placeholder="PO-000000" {...field} data-testid="input-po-number" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </>
                      )}

                      {/* Step 6: Agreement */}
                      {currentStep === 6 && (
                        <>
                          <div className="bg-slate-50 rounded-xl p-5 border border-border text-sm space-y-3">
                            <p className="font-semibold text-[#0A1F44] mb-2">By submitting this form, the Sponsor agrees to the following terms:</p>
                            <ol className="space-y-2 list-decimal list-inside text-muted-foreground">
                              <li>Sponsor agrees to provide the sponsorship amount selected above.</li>
                              <li>Sponsor acknowledges that sponsorship benefits are outlined in the GovTech Smart Cities 2026 Sponsorship Prospectus and Sponsor Benefit Matrix.</li>
                              <li>Sponsor grants GovTech Smart Cities 2026 permission to use approved logos and trademarks for event promotion and sponsor recognition.</li>
                              <li>Organizer reserves the right to make reasonable modifications to the event schedule, venue layout, sponsorship benefits, or program due to operational, safety, venue, or force majeure circumstances.</li>
                              <li>Sponsorship payment is due within 15 days of submitting this form.</li>
                              <li>All payments must be received by September 15 to be included in promotional material.</li>
                              <li>Participation as a sponsor does not imply endorsement of Sponsor products or services by GovTech Smart Cities 2026 or participating government agencies.</li>
                              <li>This agreement shall be governed by the laws of the State of California.</li>
                            </ol>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField control={form.control} name="authorizedRepName" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Authorized Representative Name <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="Full legal name" {...field} data-testid="input-auth-name" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="authorizedRepTitle" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Title <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="e.g. Chief Executive Officer" {...field} data-testid="input-auth-title" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="authorizedRepCompany" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Company <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="Legal company name" {...field} data-testid="input-auth-company" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                            <FormField control={form.control} name="agreementDate" render={({ field }) => (
                              <FormItem>
                                <FormLabel>Date <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input type="date" {...field} data-testid="input-agreement-date" /></FormControl>
                                <FormMessage />
                              </FormItem>
                            )} />
                          </div>
                          <FormField control={form.control} name="digitalInitial" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Digital Initial <span className="text-red-500">*</span> <span className="text-muted-foreground font-normal">(type your initials to acknowledge you have read the agreements)</span></FormLabel>
                              <FormControl><Input placeholder="e.g. J.S." className="max-w-xs font-mono text-lg" {...field} data-testid="input-digital-initial" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="certificationCheck" render={({ field }) => (
                            <FormItem className="flex items-start gap-3 p-4 bg-[#0A1F44]/5 rounded-xl border border-[#0A1F44]/20">
                              <FormControl>
                                <Checkbox checked={field.value} onCheckedChange={field.onChange} data-testid="checkbox-certification" />
                              </FormControl>
                              <FormLabel className="font-medium text-[#0A1F44] cursor-pointer leading-snug">
                                I certify that I am authorized to enter into this agreement on behalf of my organization and that all information provided is accurate and complete.
                              </FormLabel>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </>
                      )}

                      {/* Navigation buttons */}
                      <div className="flex justify-between items-center pt-4 border-t border-border">
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={goBack}
                          disabled={currentStep === 0}
                          className="gap-2 text-[#0A1F44] disabled:opacity-0"
                        >
                          <ArrowLeft size={16} /> Back
                        </Button>

                        {currentStep < STEPS.length - 1 ? (
                          <Button
                            type="button"
                            onClick={goNext}
                            className="bg-[#0A1F44] hover:bg-[#0A1F44]/90 text-white px-8 rounded-xl gap-2"
                          >
                            Next <ArrowRight size={16} />
                          </Button>
                        ) : (
                          <Button
                            type="submit"
                            disabled={submitting}
                            className="bg-[#3FAE49] hover:bg-[#3FAE49]/90 text-white px-8 rounded-xl gap-2"
                            data-testid="button-submit-sponsorship"
                          >
                            {submitting ? "Submitting…" : <>Submit Application <Check size={16} /></>}
                          </Button>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <p className="text-center text-white/60 text-sm mt-6">
                  Questions? Contact <a href="mailto:govtechsmartcities@gmail.com" className="underline text-white/80 hover:text-white">govtechsmartcities@gmail.com</a>
                </p>
              </form>
            </Form>
          )}
        </div>
      </section>
    </div>
  );
}
