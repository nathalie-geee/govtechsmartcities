import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowRight } from "lucide-react";

export default function Location() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black font-serif text-sidebar mb-4">Location & Travel</h1>
          <p className="text-xl text-muted-foreground">San Francisco War Memorial & Performing Arts Center</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="bg-slate-100 w-full h-[400px] rounded-2xl flex items-center justify-center mb-8 border border-border">
              <div className="text-center">
                <MapPin size={48} className="mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground font-medium">Interactive Map Placeholder</p>
                <p className="text-sm text-muted-foreground">401 Van Ness Ave, San Francisco, CA 94102</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold font-serif mb-4">Venue Address</h2>
            <address className="not-italic text-muted-foreground bg-slate-50 p-6 rounded-xl border border-border/50">
              <strong className="text-foreground text-lg block mb-2">San Francisco War Memorial</strong>
              401 Van Ness Ave<br />
              San Francisco, CA 94102<br />
              United States
            </address>
          </div>

          <div className="space-y-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">1</div>
                  Public Transit
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li><strong className="text-foreground">BART:</strong> Exit at Civic Center Station (10 min walk)</li>
                  <li><strong className="text-foreground">Muni Metro:</strong> Van Ness Station</li>
                  <li><strong className="text-foreground">Muni Bus:</strong> Lines 5, 21, 47, 49, 90</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">2</div>
                  Parking
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li><strong className="text-foreground">Performing Arts Garage:</strong> 360 Grove St</li>
                  <li><strong className="text-foreground">Civic Center Garage:</strong> 355 McAllister St</li>
                  <li><strong className="text-foreground">UC Hastings Garage:</strong> 376 Larkin St</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">3</div>
                  Airport Transfers
                </h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li><strong className="text-foreground">From SFO:</strong> Take BART Yellow Line to Civic Center (~30 mins)</li>
                  <li><strong className="text-foreground">From OAK:</strong> Take BART Blue Line to Civic Center (~40 mins)</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
