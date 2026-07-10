import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Mic, Building2, Landmark, GraduationCap, Globe2, ArrowRight } from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";

const SPEAKER_PROFILES = [
  { icon: Landmark, label: "Government leaders", text: "Ministers, CTOs, and public-sector innovators shaping digital policy." },
  { icon: Building2, label: "Industry pioneers", text: "Executives and founders building the technology behind smart cities." },
  { icon: GraduationCap, label: "Researchers & academics", text: "Leading voices on responsible AI, ethics, and data governance." },
  { icon: Globe2, label: "Global changemakers", text: "Civil-society and international figures driving civic innovation." },
];

export default function Keynotes() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h1 className="text-5xl font-black font-serif text-sidebar mb-6">Keynotes & Speakers</h1>
          <p className="text-xl text-muted-foreground">
            We're assembling a world-class lineup of leaders shaping the future of digital public
            infrastructure and responsible AI governance.
          </p>
        </div>

        {/* Coming soon card */}
        <div className="max-w-3xl mx-auto bg-slate-50 border border-border rounded-3xl px-6 md:px-12 py-12 text-center mb-16">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
            <Mic className="text-primary" size={32} />
          </div>
          <h2 className="text-2xl font-bold text-sidebar mb-2">Speaker lineup coming soon</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Speaker announcements are on the way. Join our updates list and you'll be the first to
            know as each name is confirmed.
          </p>
          <div className="max-w-md mx-auto">
            <NewsletterSignup source="keynotes" />
          </div>
        </div>

        {/* Who you'll hear from */}
        <div className="max-w-4xl mx-auto mb-16">
          <h2 className="text-2xl font-bold font-serif text-sidebar text-center mb-8">Who you'll hear from</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SPEAKER_PROFILES.map(({ icon: Icon, label, text }) => (
              <div key={label} className="flex gap-4 bg-white border border-border rounded-2xl p-6">
                <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-sidebar mb-1">{label}</h3>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CFP CTA */}
        <div className="max-w-3xl mx-auto bg-sidebar rounded-3xl p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold font-serif text-white mb-3">Interested in speaking?</h2>
          <p className="text-white/70 mb-6 max-w-xl mx-auto">
            Our Call for Speakers is open. If you have a story, breakthrough, or bold idea for the
            public interest, we'd love to hear from you.
          </p>
          <Link href="/call-for-speakers">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-13 px-8 rounded-full">
              Apply to Speak <ArrowRight className="ml-2" size={18} />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
