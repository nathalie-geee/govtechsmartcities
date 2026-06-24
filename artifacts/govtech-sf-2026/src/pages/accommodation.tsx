import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Star, ExternalLink } from "lucide-react";

import hotel1 from "@/assets/images/hotel_1.jpg";
import hotel2 from "@/assets/images/hotel_2.jpg";
import hotel3 from "@/assets/images/hotel_3.jpg";
import hotel4 from "@/assets/images/hotel_4.jpg";
import hotel5 from "@/assets/images/hotel_5.jpg";

export default function Accommodation() {
  const hotels = [
    {
      name: "The St. Francis (Union Square)",
      img: hotel1,
      stars: 5,
      distance: "1.2 miles (15 min transit)",
      price: "$$$-$$$$",
      note: "Official HQ Hotel. Shuttle service provided.",
    },
    {
      name: "Marriott Marquis San Francisco",
      img: hotel2,
      stars: 4,
      distance: "0.8 miles (10 min transit)",
      price: "$$$",
      note: "Special GovTech Rate available.",
    },
    {
      name: "InterContinental SF",
      img: hotel3,
      stars: 4,
      distance: "0.9 miles (12 min transit)",
      price: "$$$",
      note: "Special GovTech Rate available.",
    },
    {
      name: "Hotel Nikko San Francisco",
      img: hotel4,
      stars: 4,
      distance: "1.0 miles (12 min transit)",
      price: "$$$",
      note: "Limited rooms block reserved.",
    },
    {
      name: "Civic Center Inn",
      img: hotel5,
      stars: 3,
      distance: "0.3 miles (5 min walk)",
      price: "$$",
      note: "Budget-friendly option next to venue.",
    }
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-black font-serif text-sidebar mb-6">Accommodation</h1>
          <p className="text-xl text-muted-foreground">
            We have negotiated special rates at premier hotels near the San Francisco War Memorial to ensure a comfortable stay.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((hotel, idx) => (
            <Card key={idx} className="overflow-hidden border-0 shadow-md hover:shadow-xl transition-shadow group flex flex-col">
              <div className="h-64 relative overflow-hidden bg-slate-200">
                <img src={hotel.img} alt={hotel.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <Star className="text-yellow-500 fill-yellow-500" size={14} />
                  <span className="text-sm font-bold">{hotel.stars}.0</span>
                </div>
              </div>
              <CardContent className="p-6 bg-white flex flex-col flex-1">
                <h3 className="text-xl font-bold font-serif mb-2">{hotel.name}</h3>
                
                <div className="space-y-2 mb-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-primary" />
                    {hotel.distance}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold w-4 text-center">$</span>
                    {hotel.price} per night
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-lg text-sm text-sidebar font-medium mb-6">
                  {hotel.note}
                </div>

                <div className="mt-auto pt-4 border-t border-border">
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                    Book with GovTech Rate <ExternalLink size={16} className="ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
