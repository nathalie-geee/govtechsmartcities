import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Users, Building2, Lightbulb, Cpu, Zap, HeartHandshake, CircleHelp, Check, ChevronRight, Handshake, Rocket } from "lucide-react";

const PARTICIPATION_TYPES = [
  {
    value: "general-admission",
    label: "General Admission",
    desc: "Attend sessions, keynotes, and networking events",
    icon: Users,
  },
  {
    value: "sponsor",
    label: "Sponsor the Event",
    desc: "Partner with GovTech SF 2026 as an official sponsor",
    icon: Building2,
  },
  {
    value: "vendor-booth",
    label: "Apply for a Vendor Booth",
    desc: "Display your innovations on the exhibition floor",
    icon: Lightbulb,
  },
  {
    value: "workshop",
    label: "Workshop Proposal",
    desc: "Submit a proposal to lead a workshop session",
    icon: Cpu,
  },
  {
    value: "hackathon",
    label: "Hackathon",
    desc: "Compete in the GovTech innovation hackathon",
    icon: Zap,
  },
  {
    value: "community-partner",
    label: "Community Partner",
    desc: "Partner your organization or group with the conference",
    icon: Handshake,
  },
  {
    value: "pitch",
    label: "Pitch",
    desc: "Pitch your start-up or project on stage",
    icon: Rocket,
  },
  {
    value: "volunteer",
    label: "Volunteer",
    desc: "Support the event and gain behind-the-scenes access",
    icon: HeartHandshake,
  },
  {
    value: "other",
    label: "Other",
    desc: "Tell us more about how you'd like to participate",
    icon: CircleHelp,
  },
];

const INTEREST_AREAS = [
  "Artificial Intelligence & Machine Learning",
  "Smart Cities & Urban Innovation",
  "FinTech & Digital Finance",
  "Digital Public Infrastructure",
  "Civic Innovation & Democracy",
  "Public-Private Partnerships",
  "Cybersecurity & Digital Trust",
  "Sustainability & Green Tech",
  "Data Governance & Privacy",
  "Inclusive & Equitable Technology",
];

const REFERRAL_OPTIONS = [
  "Government / Colleague",
  "Social Media",
  "Email Newsletter",
  "Search Engine",
  "News Article or Press",
  "Previous GovTech Event",
  "Partner Organization",
  "Other",
];

const formSchema = z.object({
  // Step 1: Personal Info
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Valid email address is required"),
  phone: z.string().min(7, "Phone number is required"),
  organization: z.string().min(2, "Organization is required"),
  jobTitle: z.string().min(2, "Job title is required"),
  country: z.string().min(2, "Country is required"),
  sector: z.string().min(1, "Please select your sector"),
  linkedinUrl: z.string().optional(),

  // Step 2: Participation Type
  participationType: z.string().min(1, "Please select a participation type"),
  otherParticipation: z.string().optional(),

  // Dynamic: Vendor Booth
  boothInnovationDescription: z.string().optional(),
  boothCompanyName: z.string().optional(),
  boothWebsite: z.string().optional(),

  // Dynamic: Workshop Proposal
  workshopTitle: z.string().optional(),
  workshopDescription: z.string().optional(),
  workshopSpeakerBio: z.string().optional(),
  workshopPreviousPresentations: z.string().optional(),

  // Dynamic: Hackathon
  hackathonTeamName: z.string().optional(),
  hackathonTeamMembers: z.string().optional(),
  hackathonProblemArea: z.string().optional(),
  hackathonCountry: z.string().optional(),

  // Dynamic: Community Partner
  partnerOrgName: z.string().optional(),
  partnerAlignment: z.string().optional(),
  partnerSupport: z.string().optional(),
  partnerLink: z.string().optional(),

  // Dynamic: Pitch
  pitchStartupName: z.string().optional(),
  pitchStage: z.string().optional(),
  pitchDescription: z.string().optional(),
  pitchWebsite: z.string().optional(),
  pitchAlignment: z.string().optional(),

  // Dynamic: Volunteer
  volunteerRoles: z.array(z.string()).optional(),
  volunteerAvailability: z.string().optional(),

  // Step 3: Preferences & Logistics
  interestAreas: z.array(z.string()).min(1, "Please select at least one area of interest"),
  dietaryRequirements: z.string().optional(),
  accessibilityNeeds: z.string().optional(),
  referralSource: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const VOLUNTEER_ROLES = [
  "Registration Desk",
  "Session Support",
  "Tech Support",
  "Guest Relations",
  "Logistics & Wayfinding",
  "Social Media & Content",
];

const SECTORS = [
  "Federal Government",
  "State / Provincial Government",
  "Local / Municipal Government",
  "International / Intergovernmental",
  "Private Sector / Industry",
  "Academia / Research",
  "Nonprofit / Civil Society",
  "Philanthropy",
  "Media / Press",
  "Other",
];

const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

function FileUploadBox({
  label,
  file,
  onSelect,
  accept,
  hint,
  testId,
}: {
  label: string;
  file: File | null;
  onSelect: (f: File | null) => void;
  accept: string;
  hint: string;
  testId: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div>
      <label className="text-sm font-medium text-foreground block mb-2">{label} <span className="text-muted-foreground font-normal">(optional)</span></label>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => onSelect(e.target.files?.[0] ?? null)}
        data-testid={testId}
      />
      <div
        onClick={() => inputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-5 text-center text-sm cursor-pointer transition-colors ${file ? "border-[#3FAE49] bg-[#3FAE49]/5 text-foreground" : "border-border text-muted-foreground hover:border-[#005A9E] bg-white"}`}
      >
        {file ? (
          <>
            <div className="font-semibold text-[#3FAE49] mb-1">✓ {file.name}</div>
            <div className="text-xs text-muted-foreground">Click to change</div>
          </>
        ) : (
          <>
            <div className="font-medium mb-1">Click to upload</div>
            <div className="text-xs">{hint}</div>
          </>
        )}
      </div>
    </div>
  );
}

async function uploadRegistrationFile(
  base: string,
  organization: string,
  kind: "logo" | "photo",
  file: File,
): Promise<string> {
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error(`"${file.name}" is larger than the 15MB limit.`);
  }
  const urlRes = await fetch(`${base}/api/storage/registration-uploads/request-url`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ organization, kind, name: file.name, contentType: file.type, size: file.size }),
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

export default function Register() {
  const [step, setStep] = useState(1);
  const { toast } = useToast();
  const totalSteps = 3;
  const [submitting, setSubmitting] = useState(false);
  const [boothLogoFile, setBoothLogoFile] = useState<File | null>(null);
  const [partnerLogoFile, setPartnerLogoFile] = useState<File | null>(null);
  const [pitchLogoFile, setPitchLogoFile] = useState<File | null>(null);
  const [workshopPhotoFile, setWorkshopPhotoFile] = useState<File | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      organization: "",
      jobTitle: "",
      country: "",
      sector: "",
      linkedinUrl: "",
      participationType: "",
      otherParticipation: "",
      boothInnovationDescription: "",
      boothCompanyName: "",
      boothWebsite: "",
      workshopTitle: "",
      workshopDescription: "",
      workshopSpeakerBio: "",
      workshopPreviousPresentations: "",
      hackathonTeamName: "",
      hackathonTeamMembers: "",
      hackathonProblemArea: "",
      hackathonCountry: "",
      partnerOrgName: "",
      partnerAlignment: "",
      partnerSupport: "",
      partnerLink: "",
      pitchStartupName: "",
      pitchStage: "",
      pitchDescription: "",
      pitchWebsite: "",
      pitchAlignment: "",
      volunteerRoles: [],
      volunteerAvailability: "",
      interestAreas: [],
      dietaryRequirements: "",
      accessibilityNeeds: "",
      referralSource: "",
    },
  });

  const participationType = form.watch("participationType");

  const stepLabels = ["Personal Info", "Participation", "Preferences"];

  async function nextStep() {
    let fields: (keyof FormData)[] = [];
    if (step === 1) {
      fields = ["firstName", "lastName", "email", "phone", "organization", "jobTitle", "country", "sector"];
    } else if (step === 2) {
      fields = ["participationType"];
    }
    const valid = await form.trigger(fields);
    if (valid) setStep((s) => s + 1);
  }

  function prevStep() {
    setStep((s) => s - 1);
  }

  async function onSubmit(values: FormData) {
    const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
    setSubmitting(true);
    let boothLogoPath: string | undefined;
    let partnerLogoPath: string | undefined;
    let pitchLogoPath: string | undefined;
    let workshopPhotoPath: string | undefined;
    try {
      const org = values.organization || `${values.firstName}-${values.lastName}`;
      if (values.participationType === "vendor-booth" && boothLogoFile) {
        boothLogoPath = await uploadRegistrationFile(BASE, values.boothCompanyName || org, "logo", boothLogoFile);
      }
      if (values.participationType === "community-partner" && partnerLogoFile) {
        partnerLogoPath = await uploadRegistrationFile(BASE, values.partnerOrgName || org, "logo", partnerLogoFile);
      }
      if (values.participationType === "pitch" && pitchLogoFile) {
        pitchLogoPath = await uploadRegistrationFile(BASE, values.pitchStartupName || org, "logo", pitchLogoFile);
      }
      if (values.participationType === "workshop" && workshopPhotoFile) {
        workshopPhotoPath = await uploadRegistrationFile(BASE, org, "photo", workshopPhotoFile);
      }
    } catch (err) {
      toast({
        title: "File upload failed",
        description: err instanceof Error ? err.message : "We couldn't upload your file. Please try again.",
        variant: "destructive",
      });
      setSubmitting(false);
      return;
    }
    try {
      const res = await fetch(`${BASE}/api/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, boothLogoPath, partnerLogoPath, pitchLogoPath, workshopPhotoPath }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        toast({ title: "Submission failed", description: err.error ?? "Please try again.", variant: "destructive" });
        return;
      }
      setStep(4);
    } catch {
      toast({ title: "Network error", description: "Please check your connection and try again.", variant: "destructive" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pt-24 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-[#0A1F44]/10 text-[#0A1F44] px-4 py-2 rounded-full text-sm font-semibold mb-4 uppercase tracking-widest">
            GovTech SF 2026
          </div>
          <h1 className="text-4xl font-black font-serif text-[#0A1F44] mb-3">Pre-Registration</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Secure your place at the premier government technology conference of 2026 — San Francisco, October 6.
          </p>
        </div>

        {/* Progress */}
        {step < 4 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              {stepLabels.map((label, idx) => (
                <div key={label} className="flex items-center gap-2 flex-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 transition-all ${step > idx + 1 ? "bg-[#3FAE49] text-white" : step === idx + 1 ? "bg-[#0A1F44] text-white" : "bg-white border-2 border-border text-muted-foreground"}`}>
                    {step > idx + 1 ? <Check size={14} /> : idx + 1}
                  </div>
                  <span className={`text-xs font-semibold hidden sm:block ${step === idx + 1 ? "text-[#0A1F44]" : "text-muted-foreground"}`}>{label}</span>
                  {idx < totalSteps - 1 && (
                    <div className="flex-1 mx-2 h-0.5 bg-border">
                      <div className={`h-full bg-[#3FAE49] transition-all duration-500 ${step > idx + 1 ? "w-full" : "w-0"}`} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <Card className="shadow-lg border-0">
          <CardContent className="p-6 md:p-10">

            {/* Success */}
            {step === 4 ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-[#3FAE49]/10 text-[#3FAE49] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check size={36} strokeWidth={2.5} />
                </div>
                <h2 className="text-3xl font-black font-serif text-[#0A1F44] mb-3">You're Pre-Registered!</h2>
                <p className="text-muted-foreground mb-2 max-w-md mx-auto">
                  Thank you for registering for GovTech SF 2026. A confirmation has been sent to your email address.
                </p>
                <p className="text-sm text-muted-foreground mb-8">Our team will follow up with next steps based on your participation type.</p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button onClick={() => { setStep(1); form.reset(); }} variant="outline" className="border-[#0A1F44] text-[#0A1F44]">
                    Register Another Person
                  </Button>
                  <Button onClick={() => window.location.href = "/"} className="bg-[#0A1F44] hover:bg-[#0A1F44]/90 text-white">
                    Return to Home
                  </Button>
                </div>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

                  {/* ── STEP 1: Personal Information ── */}
                  <div className={step === 1 ? "block" : "hidden"}>
                    <h2 className="text-2xl font-bold font-serif text-[#0A1F44] mb-6">Personal Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <FormField control={form.control} name="firstName" render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name <span className="text-red-500">*</span></FormLabel>
                          <FormControl><Input placeholder="Jane" {...field} data-testid="input-first-name" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="lastName" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name <span className="text-red-500">*</span></FormLabel>
                          <FormControl><Input placeholder="Smith" {...field} data-testid="input-last-name" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>Email Address <span className="text-red-500">*</span></FormLabel>
                          <FormControl><Input type="email" placeholder="jane.smith@example.gov" {...field} data-testid="input-email" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number <span className="text-red-500">*</span></FormLabel>
                          <FormControl><Input placeholder="+1 (415) 000-0000" {...field} data-testid="input-phone" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="linkedinUrl" render={({ field }) => (
                        <FormItem>
                          <FormLabel>LinkedIn Profile <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
                          <FormControl><Input placeholder="linkedin.com/in/yourprofile" {...field} data-testid="input-linkedin" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="organization" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Organization <span className="text-red-500">*</span></FormLabel>
                          <FormControl><Input placeholder="City of San Francisco" {...field} data-testid="input-organization" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="jobTitle" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Job Title <span className="text-red-500">*</span></FormLabel>
                          <FormControl><Input placeholder="Director of Digital Services" {...field} data-testid="input-job-title" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="country" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Country <span className="text-red-500">*</span></FormLabel>
                          <FormControl><Input placeholder="United States" {...field} data-testid="input-country" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="sector" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Sector <span className="text-red-500">*</span></FormLabel>
                          <FormControl>
                            <select
                              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              {...field}
                              data-testid="select-sector"
                            >
                              <option value="">Select your sector</option>
                              {SECTORS.map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </div>

                  {/* ── STEP 2: Participation Type ── */}
                  <div className={step === 2 ? "block" : "hidden"}>
                    <h2 className="text-2xl font-bold font-serif text-[#0A1F44] mb-2">How Will You Participate?</h2>
                    <p className="text-muted-foreground text-sm mb-6">Select the option that best describes your role at GovTech SF 2026.</p>

                    <FormField
                      control={form.control}
                      name="participationType"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              value={field.value}
                              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                              data-testid="radiogroup-participation-type"
                            >
                              {PARTICIPATION_TYPES.map((type) => (
                                <label
                                  key={type.value}
                                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${field.value === type.value ? "border-[#005A9E] bg-[#005A9E]/5 shadow-sm" : "border-border bg-white hover:border-[#005A9E]/40 hover:bg-slate-50"}`}
                                  data-testid={`radio-participation-${type.value}`}
                                >
                                  <RadioGroupItem value={type.value} className="mt-1 shrink-0" />
                                  <div className="flex items-start gap-3">
                                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${field.value === type.value ? "bg-[#0A1F44]" : "bg-slate-100"}`}>
                                      <type.icon size={18} className={field.value === type.value ? "text-[#3FAE49]" : "text-slate-500"} />
                                    </div>
                                    <div>
                                      <div className="font-semibold text-[#0A1F44] text-sm">{type.label}</div>
                                      <div className="text-xs text-muted-foreground mt-0.5">{type.desc}</div>
                                    </div>
                                  </div>
                                </label>
                              ))}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    {/* Dynamic fields based on participation type */}
                    {participationType === "other" && (
                      <div className="mt-5 p-5 bg-slate-50 rounded-xl border border-border">
                        <FormField control={form.control} name="otherParticipation" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Please describe how you'd like to participate <span className="text-red-500">*</span></FormLabel>
                            <FormControl><Textarea rows={3} placeholder="Tell us more about your interest in GovTech SF 2026..." {...field} data-testid="textarea-other-participation" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </div>
                    )}

                    {participationType === "sponsor" && (
                      <div className="mt-5 p-5 bg-[#005A9E]/5 border border-[#005A9E]/20 rounded-xl">
                        <div className="flex items-start gap-3">
                          <Building2 size={20} className="text-[#005A9E] mt-0.5 shrink-0" />
                          <div>
                            <p className="font-semibold text-[#0A1F44] text-sm mb-1">Interested in Sponsorship?</p>
                            <p className="text-sm text-muted-foreground mb-3">Our full Sponsorship Registration Form has detailed package options, branding information, and payment terms. Complete your pre-registration here and our team will route you to the right process.</p>
                            <a href="/sponsorship" className="text-sm text-[#005A9E] font-semibold underline hover:text-[#0A1F44]">View Sponsorship Packages &rarr;</a>
                          </div>
                        </div>
                      </div>
                    )}

                    {participationType === "vendor-booth" && (
                      <div className="mt-5 space-y-4 p-5 bg-slate-50 rounded-xl border border-border">
                        <p className="text-sm font-semibold text-[#0A1F44]">Vendor Booth Details</p>
                        <FormField control={form.control} name="boothCompanyName" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Company / Organization Name</FormLabel>
                            <FormControl><Input placeholder="Your company name" {...field} data-testid="input-booth-company" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="boothWebsite" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Website</FormLabel>
                            <FormControl><Input placeholder="https://yourcompany.com" {...field} data-testid="input-booth-website" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="boothInnovationDescription" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Describe the innovations that you wish to display</FormLabel>
                            <FormControl><Textarea rows={3} placeholder="Brief description of your products, services, or innovations for the exhibition floor..." {...field} data-testid="textarea-booth-description" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FileUploadBox
                          label="Upload Logo"
                          file={boothLogoFile}
                          onSelect={setBoothLogoFile}
                          accept=".png,.jpg,.jpeg,.svg,.webp,.gif"
                          hint="PNG, JPG, SVG, WEBP, or GIF — up to 15MB"
                          testId="input-booth-logo"
                        />
                      </div>
                    )}

                    {participationType === "workshop" && (
                      <div className="mt-5 space-y-4 p-5 bg-slate-50 rounded-xl border border-border">
                        <p className="text-sm font-semibold text-[#0A1F44]">Workshop Proposal</p>
                        <FormField control={form.control} name="workshopTitle" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Workshop Title</FormLabel>
                            <FormControl><Input placeholder="e.g. AI-Powered Permitting: A City's Journey" {...field} data-testid="input-workshop-title" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="workshopDescription" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Workshop Description</FormLabel>
                            <FormControl><Textarea rows={4} placeholder="Describe your proposed session — objectives, format, target audience, and key takeaways..." {...field} data-testid="textarea-workshop-description" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="workshopSpeakerBio" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Speaker / Facilitator Bio</FormLabel>
                            <FormControl><Textarea rows={3} placeholder="Brief professional bio of the workshop leader(s)..." {...field} data-testid="textarea-workshop-bio" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="workshopPreviousPresentations" render={({ field }) => (
                          <FormItem>
                            <FormLabel>List topics and events of previous presentations for reference</FormLabel>
                            <FormControl><Textarea rows={3} placeholder={"Topic — Event, Year\nTopic — Event, Year"} {...field} data-testid="textarea-workshop-previous" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FileUploadBox
                          label="Upload Photo"
                          file={workshopPhotoFile}
                          onSelect={setWorkshopPhotoFile}
                          accept=".png,.jpg,.jpeg,.webp,.gif"
                          hint="A photo of the speaker/facilitator — PNG, JPG, WEBP, or GIF, up to 15MB"
                          testId="input-workshop-photo"
                        />
                      </div>
                    )}

                    {participationType === "hackathon" && (
                      <div className="mt-5 space-y-4 p-5 bg-slate-50 rounded-xl border border-border">
                        <p className="text-sm font-semibold text-[#0A1F44]">Hackathon Details</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField control={form.control} name="hackathonTeamName" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Team Name</FormLabel>
                              <FormControl><Input placeholder="e.g. CivicAI Squad" {...field} data-testid="input-hackathon-team" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="hackathonProblemArea" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Problem Area of Interest</FormLabel>
                              <FormControl><Input placeholder="e.g. Housing, Transit, Public Safety" {...field} data-testid="input-hackathon-problem" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="hackathonCountry" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Country Representing</FormLabel>
                              <FormControl><Input placeholder="e.g. United States" {...field} data-testid="input-hackathon-country" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                        <FormField control={form.control} name="hackathonTeamMembers" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Team Members <span className="text-muted-foreground font-normal">(names and emails, one per line)</span></FormLabel>
                            <FormControl><Textarea rows={3} placeholder={"Alex Johnson — alex@example.com\nMaria Chen — maria@example.com"} {...field} data-testid="textarea-hackathon-members" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </div>
                    )}

                    {participationType === "community-partner" && (
                      <div className="mt-5 space-y-4 p-5 bg-slate-50 rounded-xl border border-border">
                        <p className="text-sm font-semibold text-[#0A1F44]">Community Partner Details</p>
                        <FormField control={form.control} name="partnerOrgName" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name of Organization / Group</FormLabel>
                            <FormControl><Input placeholder="Your organization or group name" {...field} data-testid="input-partner-org" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="partnerAlignment" render={({ field }) => (
                          <FormItem>
                            <FormLabel>How does the purpose of your group align with the objective of this conference?</FormLabel>
                            <FormControl><Textarea rows={3} placeholder="Tell us about your group's mission and how it connects to civic innovation..." {...field} data-testid="textarea-partner-alignment" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="partnerSupport" render={({ field }) => (
                          <FormItem>
                            <FormLabel>How would you like to support / partner with the GovTech Smart Cities Conference?</FormLabel>
                            <FormControl><Textarea rows={3} placeholder="e.g. promotion, co-hosted events, community outreach, in-kind support..." {...field} data-testid="textarea-partner-support" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="partnerLink" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Share group link, website, page</FormLabel>
                            <FormControl><Input placeholder="https://..." {...field} data-testid="input-partner-link" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FileUploadBox
                          label="Upload Logo"
                          file={partnerLogoFile}
                          onSelect={setPartnerLogoFile}
                          accept=".png,.jpg,.jpeg,.svg,.webp,.gif"
                          hint="PNG, JPG, SVG, WEBP, or GIF — up to 15MB"
                          testId="input-partner-logo"
                        />
                      </div>
                    )}

                    {participationType === "pitch" && (
                      <div className="mt-5 space-y-4 p-5 bg-slate-50 rounded-xl border border-border">
                        <p className="text-sm font-semibold text-[#0A1F44]">Pitch Details</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <FormField control={form.control} name="pitchStartupName" render={({ field }) => (
                            <FormItem>
                              <FormLabel>Name of Start-up / Project</FormLabel>
                              <FormControl><Input placeholder="Your start-up or project name" {...field} data-testid="input-pitch-name" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                          <FormField control={form.control} name="pitchStage" render={({ field }) => (
                            <FormItem>
                              <FormLabel>State of Development</FormLabel>
                              <FormControl><Input placeholder="e.g. Idea, Prototype, Pilot, In Market" {...field} data-testid="input-pitch-stage" /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )} />
                        </div>
                        <FormField control={form.control} name="pitchDescription" render={({ field }) => (
                          <FormItem>
                            <FormLabel>What's your pitch? Let's learn about you more!</FormLabel>
                            <FormControl><Textarea rows={4} placeholder="Tell us what you're building, the problem it solves, and who it serves..." {...field} data-testid="textarea-pitch-description" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="pitchWebsite" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Website</FormLabel>
                            <FormControl><Input placeholder="https://..." {...field} data-testid="input-pitch-website" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="pitchAlignment" render={({ field }) => (
                          <FormItem>
                            <FormLabel>How does this product align with the purpose of the GovTech Smart Cities Conference?</FormLabel>
                            <FormControl><Textarea rows={3} placeholder="Describe how your product advances civic innovation or smart city goals..." {...field} data-testid="textarea-pitch-alignment" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FileUploadBox
                          label="Upload Logo"
                          file={pitchLogoFile}
                          onSelect={setPitchLogoFile}
                          accept=".png,.jpg,.jpeg,.svg,.webp,.gif"
                          hint="PNG, JPG, SVG, WEBP, or GIF — up to 15MB"
                          testId="input-pitch-logo"
                        />
                      </div>
                    )}

                    {participationType === "volunteer" && (
                      <div className="mt-5 space-y-4 p-5 bg-slate-50 rounded-xl border border-border">
                        <p className="text-sm font-semibold text-[#0A1F44]">Volunteer Preferences</p>
                        <FormField control={form.control} name="volunteerRoles" render={() => (
                          <FormItem>
                            <FormLabel>Preferred Roles <span className="text-muted-foreground font-normal">(select all that apply)</span></FormLabel>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                              {VOLUNTEER_ROLES.map((role) => (
                                <FormField key={role} control={form.control} name="volunteerRoles" render={({ field }) => (
                                  <FormItem className="flex items-center gap-2 p-3 rounded-lg border border-border hover:bg-white transition-colors">
                                    <FormControl>
                                      <Checkbox
                                        checked={(field.value ?? []).includes(role)}
                                        onCheckedChange={(checked) => {
                                          const current = field.value ?? [];
                                          field.onChange(checked ? [...current, role] : current.filter((r) => r !== role));
                                        }}
                                        data-testid={`checkbox-volunteer-role-${role.toLowerCase().replace(/\s+/g, "-")}`}
                                      />
                                    </FormControl>
                                    <FormLabel className="font-normal text-sm cursor-pointer">{role}</FormLabel>
                                  </FormItem>
                                )} />
                              ))}
                            </div>
                            <FormMessage />
                          </FormItem>
                        )} />
                        <FormField control={form.control} name="volunteerAvailability" render={({ field }) => (
                          <FormItem>
                            <FormLabel>Availability</FormLabel>
                            <FormControl><Input placeholder="e.g. Full day, mornings only, afternoons only..." {...field} data-testid="input-volunteer-availability" /></FormControl>
                            <FormMessage />
                          </FormItem>
                        )} />
                      </div>
                    )}
                  </div>

                  {/* ── STEP 3: Preferences & Logistics ── */}
                  <div className={step === 3 ? "block" : "hidden"}>
                    <h2 className="text-2xl font-bold font-serif text-[#0A1F44] mb-2">Preferences &amp; Logistics</h2>
                    <p className="text-muted-foreground text-sm mb-6">Help us personalise your experience and ensure all your needs are met.</p>

                    {/* Areas of Interest */}
                    <div className="mb-6">
                      <FormField control={form.control} name="interestAreas" render={() => (
                        <FormItem>
                          <FormLabel className="text-base font-semibold text-[#0A1F44]">Areas of Interest <span className="text-red-500">*</span></FormLabel>
                          <p className="text-xs text-muted-foreground mb-3">Select all topics relevant to you — used for session recommendations and networking matchmaking.</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {INTEREST_AREAS.map((area) => (
                              <FormField key={area} control={form.control} name="interestAreas" render={({ field }) => (
                                <FormItem className="flex items-center gap-2 p-3 rounded-lg border border-border hover:bg-slate-50 transition-colors">
                                  <FormControl>
                                    <Checkbox
                                      checked={(field.value ?? []).includes(area)}
                                      onCheckedChange={(checked) => {
                                        const current = field.value ?? [];
                                        field.onChange(checked ? [...current, area] : current.filter((a) => a !== area));
                                      }}
                                      data-testid={`checkbox-interest-${area.toLowerCase().replace(/\s+/g, "-").slice(0, 30)}`}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal text-sm cursor-pointer leading-tight">{area}</FormLabel>
                                </FormItem>
                              )} />
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    {/* Dietary & Accessibility */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                      <FormField control={form.control} name="dietaryRequirements" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Dietary Requirements <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
                          <FormControl><Input placeholder="Vegetarian, Vegan, Halal, Kosher, Gluten-free..." {...field} data-testid="input-dietary" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="accessibilityNeeds" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Accessibility Needs <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
                          <FormControl><Input placeholder="Wheelchair access, ASL interpretation, etc." {...field} data-testid="input-accessibility" /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                    {/* How did you hear */}
                    <div className="mb-6">
                      <FormField control={form.control} name="referralSource" render={({ field }) => (
                        <FormItem>
                          <FormLabel>How did you hear about GovTech SF 2026? <span className="text-muted-foreground font-normal">(optional)</span></FormLabel>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {REFERRAL_OPTIONS.map((opt) => (
                              <button
                                type="button"
                                key={opt}
                                onClick={() => field.onChange(opt)}
                                className={`px-4 py-2 rounded-full text-sm border font-medium transition-all ${field.value === opt ? "bg-[#0A1F44] text-white border-[#0A1F44]" : "bg-white border-border text-muted-foreground hover:border-[#0A1F44]/40"}`}
                                data-testid={`button-referral-${opt.toLowerCase().replace(/\s+/g, "-")}`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>

                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between pt-6 border-t border-border mt-6">
                    {step > 1 ? (
                      <Button type="button" variant="outline" onClick={prevStep} className="border-[#0A1F44] text-[#0A1F44]" data-testid="button-prev">
                        Back
                      </Button>
                    ) : <div />}

                    {step < totalSteps ? (
                      <Button type="button" onClick={nextStep} className="bg-[#0A1F44] hover:bg-[#0A1F44]/90 text-white gap-2" data-testid="button-next">
                        Continue <ChevronRight size={16} />
                      </Button>
                    ) : (
                      <Button type="submit" disabled={submitting} className="bg-[#3FAE49] hover:bg-[#3FAE49]/90 text-white gap-2 font-bold" data-testid="button-submit-registration">
                        {submitting ? "Submitting..." : "Submit Pre-Registration"} <ChevronRight size={16} />
                      </Button>
                    )}
                  </div>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Questions? Contact <a href="mailto:govtechsmartcities@gmail.com" className="underline hover:text-foreground">govtechsmartcities@gmail.com</a>
        </p>
      </div>
    </div>
  );
}
