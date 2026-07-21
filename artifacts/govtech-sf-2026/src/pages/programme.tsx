import { Card, CardContent } from "@/components/ui/card";
import { Clock, MapPin, User } from "lucide-react";
import { Button } from "react-day-picker";
import { Link } from "wouter";

export default function Programme() {
  const sessions = [
    { time: "08:00 AM", type: "Registration", title: "Badge Pickup & Networking Breakfast", location: "Main Foyer", speaker: null },
    { time: "09:30 AM", type: "Opening Ceremony", title: "Welcome to GovTech SF 2026", location: "Grand Hall", speaker: "Mayor of San Francisco" },
    { time: "10:00 AM", type: "Keynote", title: "The Next Decade of Digital Public Infrastructure", location: "Grand Hall", speaker: "Dr. Elena Rodriguez" },
    { time: "11:15 AM", type: "Networking", title: "Coffee Break & Exhibition Opening", location: "Innovation Hall", speaker: null },
    { time: "11:45 AM", type: "Panel", title: "Ethical AI Governance at Scale", location: "Room A", speaker: "Panel of 4 experts" },
    { time: "01:00 PM", type: "Lunch", title: "Delegate Lunch", location: "Dining Pavilion", speaker: null },
    { time: "02:30 PM", type: "Tech Demo", title: "Smart City Infrastructure Showcase", location: "Innovation Hall", speaker: "Multiple Vendors" },
    { time: "04:00 PM", type: "Plenary", title: "Climate Tech & Sustainability", location: "Grand Hall", speaker: "Prof. Sarah Jenkins" },
    { time: "05:00 PM", type: "Closing Ceremony", title: "The Road Ahead", location: "Grand Hall", speaker: "Conference Co-Chairs" },
    { time: "06:00 PM", type: "Evening Event", title: "Welcome Reception", location: "City Hall Rotunda", speaker: null },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h1 className="text-5xl font-black font-serif text-sidebar mb-4">Event Programme</h1>
            <p className="text-xl text-muted-foreground">One day of intense collaboration, learning, and action — October 6, 2026.</p>
          </div>
          <Link href="/tickets">
            <Button className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8">
              Register for Sessions
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          {sessions.map((session, idx) => (
            <Card key={idx} className="border border-border/50 hover:border-primary/50 transition-colors group">
              <CardContent className="p-0 flex flex-col md:flex-row">
                <div className="md:w-48 bg-slate-50 p-6 flex items-center md:justify-center border-b md:border-b-0 md:border-r border-border/50 font-bold text-lg text-sidebar shrink-0">
                  <Clock className="mr-2 text-primary" size={20} />
                  {session.time}
                </div>
                <div className="p-6 flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                      {session.type}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold font-serif text-sidebar mb-4">{session.title}</h3>
                  <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      {session.location}
                    </div>
                    {session.speaker && (
                      <div className="flex items-center gap-2">
                        <User size={16} />
                        {session.speaker}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
