import { Card, CardContent } from "@/components/ui/card";
import { Users, Mic, Laptop, LayoutGrid, Coffee, GlassWater, BookOpen, Map } from "lucide-react";

export default function ConferenceElements() {
  const elements = [
    {
      icon: Users,
      title: "Plenary Sessions",
      description: "Main stage gatherings where global leaders set the agenda, announce major initiatives, and share overarching visions for the future of GovTech."
    },
    {
      icon: Mic,
      title: "Panel Discussions",
      description: "Interactive debates featuring diverse perspectives from government, industry, and academia on specific policy and technology challenges."
    },
    {
      icon: Laptop,
      title: "Tech Demos",
      description: "Live demonstrations of cutting-edge civic tech, smart city platforms, and digital public goods currently being deployed."
    },
    {
      icon: LayoutGrid,
      title: "Exhibition Floor",
      description: "A bustling marketplace where over 120 GovTech vendors, startups, and international delegations showcase their solutions."
    },
    {
      icon: Coffee,
      title: "Networking Events",
      description: "Structured and unstructured opportunities to connect with peers, find potential partners, and exchange ideas in relaxed settings."
    },
    {
      icon: GlassWater,
      title: "Gala Dinner",
      description: "Our premier evening event celebrating the GovTech Innovator Awards, held in the spectacular San Francisco City Hall."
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

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-black font-serif text-sidebar mb-6">Conference Elements</h1>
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
  );
}
