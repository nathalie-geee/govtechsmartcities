import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <h1 className="text-5xl font-black font-serif text-sidebar mb-8">About the Event</h1>
        
        <div className="prose prose-lg max-w-none text-muted-foreground mb-12">
          <p className="text-xl font-medium text-foreground">
            GovTech SF 2026 is a world-class government technology conference bringing together leaders at the forefront of civic innovation in San Francisco.
          </p>
          <p>
            We convene leaders from government, industry, academia, philanthropy, civil society, and the international community to explore how emerging technologies advance the public good. The event serves as a premier summit where history is made — bringing serious gravity combined with optimistic momentum to the challenges of our time.
          </p>
        </div>

        <h2 className="text-3xl font-bold font-serif text-sidebar mb-6">Our Objectives</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {[
            "Promote equitable access to AI and emerging technologies worldwide",
            "Foster cross-sector collaboration (government, private sector, academia, nonprofits, philanthropy, international partners)",
            "Encourage cross-pollination of ideas across industries, disciplines, and cultures",
            "Advance responsible AI governance, transparency, and trust",
            "Explore sustainable approaches to AI and digital infrastructure",
            "Highlight emerging GovTech policies and real-world implementations globally",
            "Create meaningful partnerships that accelerate innovation",
            "Champion diversity of thought as a catalyst for inclusive innovation"
          ].map((objective, idx) => (
            <Card key={idx} className="border-l-4 border-l-primary">
              <CardContent className="p-6">
                <p className="font-medium text-foreground">{objective}</p>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </div>
  );
}
