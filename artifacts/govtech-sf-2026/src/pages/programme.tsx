import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { tracks, TRACKS_TAGLINE } from "@/data/tracks";
import { Users, Mic, Laptop, LayoutGrid, Coffee, BookOpen, Map, MessagesSquare, Code2, Presentation, Sunrise, Network, GraduationCap, Landmark, Bot, ShieldCheck, Scale, TrainFront, Cpu, Wallet, HeartPulse, Globe2 } from "lucide-react";

const trackIcons = [Bot, ShieldCheck, Scale, TrainFront, Cpu, Wallet, HeartPulse, Globe2];
const trackAccents = [
  "from-primary/15 to-primary/5 text-primary",
  "from-secondary/15 to-secondary/5 text-secondary",
];

const elements = [
  {
    icon: Users,
    title: "Plenary Sessions",
    description: "Main stage gatherings where global leaders set the agenda, announce major initiatives, and share overarching visions for the future of GovTech."
  },
  {
    icon: Mic,
    title: "Panel Discussions",
    description: "Interactive discussions featuring diverse perspectives from government, industry, and academia on specific policy and technology challenges."
  },
  {
    icon: MessagesSquare,
    title: "Debate",
    description: "Structured, moderated debates where opposing viewpoints on the most pressing GovTech policy questions are argued and stress-tested in front of a live audience."
  },
  {
    icon: Laptop,
    title: "Tech Demos",
    description: "Live demonstrations of cutting-edge civic tech, smart city platforms, and digital public goods currently being deployed."
  },
  {
    icon: Code2,
    title: "Global Hackathon",
    description: "An intensive build sprint bringing together developers, designers, and public servants to prototype solutions to real civic challenges."
  },
  {
    icon: Presentation,
    title: "Pitch Event",
    description: "Startups and innovators pitch their GovTech solutions to a panel of investors, agency leaders, and potential government buyers."
  },
  {
    icon: Sunrise,
    title: "Innovation Breakfast",
    description: "An early-morning gathering over breakfast for candid, high-level conversations between government leaders and innovators before the day begins."
  },
  {
    icon: Network,
    title: "Civic Innovation Exchange",
    description: "A collaborative marketplace of ideas where cities, agencies, and solution-providers exchange proven approaches, lessons learned, and partnership opportunities."
  },
  {
    icon: GraduationCap,
    title: "Youth Participation, Ideation & Insight",
    description: "Dedicated sessions that bring young voices into the conversation—capturing fresh ideas and gathering insights to shape the future of public services."
  },
  {
    icon: LayoutGrid,
    title: "Exhibition Floor",
    description: "A curated marketplace where a select group of industry-defining vendors, startups, and international delegations showcase their solutions."
  },
  {
    icon: Coffee,
    title: "Networking Events",
    description: "Structured and unstructured opportunities to connect with peers, find potential partners, and exchange ideas in relaxed settings."
  },
  {
    icon: Landmark,
    title: "Government Roundtable",
    description: "Exclusive, closed-door discussions between senior government officials and our top-tier sponsors, driving high-level dialogue on policy and partnership."
  },
  {
    icon: BookOpen,
    title: "Workshop Sessions",
    description: "Deep-dive, roll-up-your-sleeves sessions where participants collaboratively draft frameworks, policies, and implementation guides."
  },
  {
    icon: Map,
    title: "Site Visits",
    description: "Exclusive curated tours to major Silicon Valley tech headquarters and innovative San Francisco municipal tech deployments."
  }
];

export default function Programme() {
  return (
    <div className="pt-24 pb-20">
      <div className="relative overflow-hidden bg-sidebar mb-16">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_30%,#3FAE49_0%,transparent_45%),radial-gradient(circle_at_80%_70%,#2563eb_0%,transparent_45%)]" />
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="container mx-auto px-4 md:px-8 max-w-5xl relative py-16 md:py-20">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <h1 className="text-5xl font-black font-serif text-white mb-4">Event Program</h1>
              <p className="text-xl text-white/80">{TRACKS_TAGLINE}</p>
            </div>
            <Link href="/register">
              <Button className="rounded-full bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8">
                Apply to join the speaker program
              </Button>
            </Link>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            {tracks.map((track, idx) => {
              const Icon = trackIcons[idx];
              return (
                <span key={track.name} className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs font-semibold px-3.5 py-1.5">
                  <Icon size={14} className="text-[#C8FF5A]" />
                  {track.name.split(",")[0]}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <div className="space-y-4">
          {tracks.map((track, idx) => {
            const Icon = trackIcons[idx];
            const accent = trackAccents[idx % 2];
            return (
              <motion.div
                key={track.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.03 }}
                className="relative overflow-hidden bg-white border border-border/60 hover:border-primary/50 transition-colors rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-5 md:gap-8"
                data-testid={`card-track-${idx + 1}`}
              >
                <Icon className="absolute -right-6 -bottom-6 w-36 h-36 text-sidebar/[0.04] rotate-[-8deg] pointer-events-none" />
                <div className="shrink-0 flex md:flex-col items-center gap-3">
                  <span className={`inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent}`}>
                    <Icon size={26} />
                  </span>
                  <span className="text-xs font-black tracking-widest text-muted-foreground/60">0{idx + 1}</span>
                </div>
                <div className="flex-1 relative">
                  <h3 className="text-2xl font-bold font-serif text-sidebar mb-2">{track.name}</h3>
                  <p className="text-muted-foreground mb-4">{track.framing}</p>
                  <ul className="space-y-2">
                    {track.subtracks.map((sub) => (
                      <li key={sub} className="flex items-start gap-3 text-sm font-medium text-sidebar">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black font-serif text-sidebar mb-6">Conference Elements</h2>
            <p className="text-xl text-muted-foreground">
              A comprehensive ecosystem designed to inspire, educate, and facilitate meaningful action.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {elements.map((element, idx) => (
              <Card key={idx} className="border border-border hover:border-primary/50 transition-colors h-full">
                <CardContent className="p-8">
                  <div className="w-14 h-14 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-6">
                    <element.icon size={28} />
                  </div>
                  <h3 className="text-2xl font-bold font-serif mb-4 text-sidebar">{element.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {element.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
