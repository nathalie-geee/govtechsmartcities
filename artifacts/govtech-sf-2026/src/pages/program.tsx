import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Info } from "lucide-react";
import { Link } from "wouter";
import NewsletterSignup from "@/components/NewsletterSignup";
import { TRACKS } from "@/data/tracks";

export default function Program() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6">
          <div>
            <h1 className="text-5xl font-black font-serif text-sidebar mb-4">Event Program</h1>
            <p className="text-xl text-muted-foreground">
              One focused day of learning, collaboration, and action — October 6, 2026, San Francisco.
            </p>
          </div>
          <a href="/#pre-register">
            <Button className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8">
              Pre-Registration
            </Button>
          </a>
        </div>

        <div className="flex items-start gap-3 bg-secondary/10 border border-secondary/20 rounded-2xl p-5 mb-10 text-sm text-muted-foreground">
          <Info className="text-secondary shrink-0 mt-0.5" size={18} />
          <p>
            This is the provisional shape of the day. Session titles, speakers, and venues will be
            announced as they are confirmed — and the program may evolve as we finalize the line-up.
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-black font-serif text-sidebar mb-2">Conference Tracks</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Four days' worth of conversation, in one day, across eight tracks.
          </p>
          <Accordion type="multiple" className="space-y-3">
            {TRACKS.map((track, i) => (
              <AccordionItem
                key={i}
                value={`track-${i}`}
                className="border border-border/60 rounded-2xl px-6 bg-white data-[state=open]:border-primary/50 transition-colors"
              >
                <AccordionTrigger className="hover:no-underline py-5 text-left">
                  <div className="flex items-start gap-4 pr-4">
                    <span className="text-sm font-black text-primary bg-primary/10 rounded-full w-8 h-8 flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold text-sidebar leading-snug">{track.name}</h3>
                      <p className="text-sm text-muted-foreground font-normal mt-1">{track.tagline}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-5 pl-12">
                  <ul className="space-y-2">
                    {track.subtracks.map((sub, j) => (
                      <li key={j} className="flex items-center gap-2 text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-16 bg-slate-50 border border-border rounded-3xl p-8 md:p-10 text-center">
          <h2 className="text-2xl font-bold font-serif text-sidebar mb-3">Be the first to see the full line-up</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            We'll email you the moment sessions and speakers are confirmed.
          </p>
          <div className="max-w-md mx-auto">
            <NewsletterSignup source="program" />
          </div>
          <p className="text-sm text-muted-foreground mt-6">
            Want to shape the program?{" "}
            <Link href="/call-for-speakers" className="text-primary font-medium hover:underline">
              Submit a speaker proposal
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
