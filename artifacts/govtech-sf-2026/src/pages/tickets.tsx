import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { Link } from "wouter";

export default function Tickets() {
  const tiers = [
    {
      name: "Student / Academic",
      price: "$199",
      description: "For university students and full-time academics.",
      features: [
        "Access to all Keynotes & Panels",
        "Exhibition Floor access",
        "Networking Breaks",
        "Digital Certificate of Attendance"
      ],
      buttonText: "Register Now",
      highlight: false
    },
    {
      name: "Government / NGO",
      price: "$499",
      description: "Discounted rate for public sector and non-profits.",
      features: [
        "All Student features",
        "Access to Workshop Sessions",
        "GovTech Welcome Reception",
        "Post-event report and recordings"
      ],
      buttonText: "Register Now",
      highlight: false
    },
    {
      name: "Standard Delegate",
      price: "$899",
      description: "General admission for industry professionals.",
      features: [
        "All Government features",
        "Dedicated B2B networking app",
        "Standard Lunch included",
        "Priority seating at Keynotes"
      ],
      buttonText: "Register Now",
      highlight: true
    },
    {
      name: "VIP / Premium",
      price: "$1,499",
      description: "The ultimate GovTech experience.",
      features: [
        "All Standard features",
        "Access to VIP Lounge & Meeting Rooms",
        "Invitation to the Welcome Reception",
        "Exclusive Site Visits (Silicon Valley)"
      ],
      buttonText: "Register Premium",
      highlight: false
    }
  ];

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-black font-serif text-sidebar mb-6">Tickets & Registration</h1>
          <p className="text-xl text-muted-foreground">
            Secure your place at the world's most consequential government technology summit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier, idx) => (
            <Card key={idx} className={`relative flex flex-col h-full ${tier.highlight ? 'border-primary shadow-xl scale-105 z-10' : 'border-border'}`}>
              {tier.highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">
                  Most Popular
                </div>
              )}
              <CardHeader className="text-center pt-8 pb-4">
                <CardTitle className="text-xl font-bold font-serif mb-2">{tier.name}</CardTitle>
                <div className="text-4xl font-black text-sidebar mb-2">{tier.price}</div>
                <p className="text-sm text-muted-foreground min-h-[40px]">{tier.description}</p>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {tier.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm">
                      <Check className="text-primary shrink-0 mt-0.5" size={16} />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="pt-6 pb-8">
                <Link href="/register" className="w-full">
                  <Button className={`w-full ${tier.highlight ? 'bg-primary hover:bg-primary/90' : 'bg-sidebar hover:bg-sidebar/90'}`}>
                    {tier.buttonText}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-slate-50 p-8 rounded-2xl text-center border border-border">
          <h3 className="text-2xl font-bold font-serif mb-4 text-sidebar">Need to register a group?</h3>
          <p className="text-muted-foreground mb-6">
            We offer specialized packages for delegations of 5 or more attendees. 
          </p>
          <Button variant="outline" className="border-sidebar text-sidebar hover:bg-sidebar hover:text-white">
            Contact Registration Team
          </Button>
        </div>
      </div>
    </div>
  );
}
