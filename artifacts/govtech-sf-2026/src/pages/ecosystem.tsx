import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import NewsletterSignup from "@/components/NewsletterSignup";
import { Network } from "lucide-react";

export default function Ecosystem() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <h1 className="text-5xl font-black font-serif text-sidebar mb-4">Ecosystem</h1>
        <p className="text-xl text-muted-foreground mb-12">
          The partners, sponsors, and community organizations powering GovTech Smart Cities 2026.
        </p>

        <div className="flex flex-col items-center gap-5 bg-slate-50 border border-border rounded-3xl px-8 md:px-12 py-14 text-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Network className="text-primary" size={32} />
          </div>
          <p className="text-2xl font-bold text-sidebar">Ecosystem details coming soon</p>
          <p className="text-muted-foreground max-w-xl">
            We're assembling the network of organizations taking part in the conference. Check back
            soon, or sign up to be notified as partners are announced.
          </p>
          <div className="w-full max-w-md pt-2">
            <NewsletterSignup source="ecosystem" />
          </div>
          <p className="text-sm text-muted-foreground pt-2">
            Interested in joining the ecosystem?{" "}
            <Link href="/sponsorship" className="text-primary font-medium hover:underline">
              Explore sponsorship
            </Link>
          </p>
          <Link href="/register">
            <Button className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 mt-2">
              Pre-Registration
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
