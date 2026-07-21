import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import speaker1 from "@/assets/images/speaker-1.png";
import speaker2 from "@/assets/images/speaker-2.png";
import speaker3 from "@/assets/images/speaker-3.png";
import speaker4 from "@/assets/images/speaker-4.png";
import speaker5 from "@/assets/images/speaker-5.png";
import speaker6 from "@/assets/images/speaker-6.png";
import speaker7 from "@/assets/images/speaker-7.png";
import speaker8 from "@/assets/images/speaker-8.png";

export default function Keynotes() {
  const speakers = [
    { img: speaker1, name: "Dr. Elena Rodriguez", title: "Minister of Digital Transformation", org: "Gov of Spain", track: "Digital Infrastructure" },
    { img: speaker2, name: "James Chen", title: "Chief Innovation Officer", org: "Global Tech Initiative", track: "Public-Private Partnerships" },
    { img: speaker3, name: "Prof. Sarah Jenkins", title: "Director of AI Ethics", org: "Stanford University", track: "Artificial Intelligence" },
    { img: speaker4, name: "Mariah Foster", title: "CEO", org: "CivicTech Solutions", track: "Civic Innovation" },
    { img: speaker5, name: "David Kim", title: "Founder", org: "NextGen Gov", track: "Smart Cities" },
    { img: speaker6, name: "Hon. Robert Davis", title: "Secretary of Technology", org: "UK Government", track: "Policy" },
    { img: speaker7, name: "Dr. Anita Patel", title: "Lead Data Scientist", org: "UN Innovation Lab", track: "Artificial Intelligence" },
    { img: speaker8, name: "Marcus Johnson", title: "Director of Urban Planning", org: "City of Singapore", track: "Smart Cities" },
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-black font-serif text-sidebar mb-6">Keynotes & Speakers</h1>
          <p className="text-xl text-muted-foreground">
            Hear from the pioneers who are shaping the future of digital public infrastructure and responsible AI governance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {speakers.map((speaker, i) => (
            <Card key={i} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow group">
              <div className="aspect-square relative overflow-hidden bg-slate-100">
                <img src={speaker.img} alt={speaker.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <CardContent className="p-6 bg-white">
                <Badge variant="secondary" className="mb-3 bg-secondary/10 text-secondary hover:bg-secondary/20">{speaker.track}</Badge>
                <h3 className="text-xl font-bold font-serif mb-1">{speaker.name}</h3>
                <p className="text-primary font-medium text-sm mb-1">{speaker.title}</p>
                <p className="text-sm text-muted-foreground">{speaker.org}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
