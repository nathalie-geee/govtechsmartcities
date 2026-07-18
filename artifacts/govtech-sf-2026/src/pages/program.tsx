import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Clock, MapPin, Info } from "lucide-react";
import { Link } from "wouter";
import NewsletterSignup from "@/components/NewsletterSignup";
import { TRACKS } from "@/data/tracks";

interface Session {
  time: string;
  type: string;
  title: string;
  description: string;
  location: string;
}

export default function Program() {
  const sessions: Session[] = [
    {
      time: "8:00 AM",
      type: "Registration",
      title: "Check-In & Networking Breakfast",
      description: "Badge pickup, coffee, and informal networking before the day begins.",
      location: "Main Foyer",
    },
    {
      time: "9:00 AM",
      type: "Opening Plenary",
      title: "Welcome & Opening Remarks",
      description: "The conference co-chairs open the day and frame the mission: a summit on the future of the civic state.",
      location: "Main Stage",
    },
    {
      time: "9:30 AM",
      type: "Keynote",
      title: "Opening Keynote",
      description: "A headline address on the future of government technology. Speaker to be announced.",
      location: "Main Stage",
    },
    {
      time: "10:30 AM",
      type: "Networking",
      title: "Morning Break",
      description: "Coffee and connections with fellow delegates, sponsors, and partners.",
      location: "Networking Hall",
    },
    {
      time: "11:00 AM",
      type: "Panels",
      title: "Morning Breakout Sessions",
      description: "Parallel panels and talks across the eight conference tracks — from AI for public good and digital trust to mobility, robotics, and climate resilience. Sessions to be announced.",
      location: "Breakout Rooms",
    },
    {
      time: "12:30 PM",
      type: "Lunch",
      title: "Delegate Lunch & Roundtables",
      description: "Lunch with optional themed roundtable discussions hosted by community leaders.",
      location: "Dining Hall",
    },
    {
      time: "1:45 PM",
      type: "Workshops",
      title: "Afternoon Workshops & Demos",
      description: "Hands-on workshops and live technology demonstrations from public-sector innovators. Line-up to be announced.",
      location: "Workshop Rooms",
    },
    {
      time: "3:15 PM",
      type: "Networking",
      title: "Afternoon Break",
      description: "A final chance to connect before the closing sessions.",
      location: "Networking Hall",
    },
    {
      time: "3:45 PM",
      type: "Plenary",
      title: "Closing Panel & Keynote",
      description: "A closing conversation on what it takes to move from pilots to citywide impact. Speakers to be announced.",
      location: "Main Stage",
    },
    {
      time: "5:00 PM",
      type: "Closing",
      title: "Closing Remarks & The Road Ahead",
      description: "Key takeaways and commitments for the year ahead.",
      location: "Main Stage",
    },
    {
      time: "5:30 PM",
      type: "Reception",
      title: "Evening Networking Reception",
      description: "Wind down the day with drinks and conversation alongside speakers, sponsors, and delegates.",
      location: "Reception Area",
    },
  ];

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

        <h2 className="text-3xl md:text-4xl font-black font-serif text-sidebar mb-8">Shape of the Day</h2>
        <div className="space-y-4">
          {sessions.map((session, idx) => (
            <Card key={idx} className="border border-border/50 hover:border-primary/50 transition-colors">
              <CardContent className="p-0 flex flex-col md:flex-row">
                <div className="md:w-44 bg-slate-50 p-6 flex items-center md:justify-center border-b md:border-b-0 md:border-r border-border/50 font-bold text-lg text-sidebar shrink-0">
                  <Clock className="mr-2 text-primary" size={20} />
                  {session.time}
                </div>
                <div className="p-6 flex-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {session.type}
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-sidebar mt-3 mb-2">{session.title}</h3>
                  <p className="text-muted-foreground mb-4">{session.description}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin size={16} />
                    {session.location}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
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
