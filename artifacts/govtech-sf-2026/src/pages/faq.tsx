import { Link } from "wouter";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ_GROUPS: { category: string; items: { q: string; a: string }[] }[] = [
  {
    category: "Registration & Tickets",
    items: [
      {
        q: "What is included in my conference ticket?",
        a: "All passes include access to keynotes, panels, and the exhibition floor on October 6, 2026, plus the networking app, catered lunch, and refreshments. Higher tiers add priority seating, the Welcome Reception, and reserved sessions. See the Tickets page for a full tier-by-tier comparison.",
      },
      {
        q: "Is there a discounted rate for government or students?",
        a: "Yes. We offer dedicated Government and Student rates. Valid government or student identification is required at check-in. Group rates are available for delegations of five or more.",
      },
      {
        q: "Can I transfer or refund my ticket?",
        a: "Tickets are transferable to a colleague at any time before the event at no charge — just contact us with the new attendee's details. Refund eligibility depends on how far in advance you cancel; see our Terms of Service for the full policy.",
      },
      {
        q: "How do group bookings work?",
        a: "Delegations of five or more qualify for group pricing. Start a group booking from the Tickets page or email us and we'll coordinate a single invoice and attendee roster for your organization.",
      },
    ],
  },
  {
    category: "Programme & Speakers",
    items: [
      {
        q: "When will the speaker line-up and full programme be announced?",
        a: "We are actively confirming speakers and finalizing the agenda. The best way to be notified the moment they're published is to join our updates list — you'll find the sign-up on our home page.",
      },
      {
        q: "Can I apply to speak at the conference?",
        a: "Absolutely. We welcome proposals from practitioners, researchers, and public-sector leaders through our Call for Speakers. Submit your session idea and we'll review it against the programme.",
      },
      {
        q: "What session formats are on offer?",
        a: "The programme spans plenaries, keynotes, debates, a global hackathon, pitch events, roundtables, workshops, and more. See the Conference Elements page for the full range of formats.",
      },
    ],
  },
  {
    category: "Travel & Venue",
    items: [
      {
        q: "Where is the conference held?",
        a: "The conference takes place in San Francisco, California. Full venue details, transit directions, parking, and airport-transfer guidance are on the Location & Travel page.",
      },
      {
        q: "Do you provide visa invitation letters for international attendees?",
        a: "Yes. Registered international attendees can request an official invitation letter to support a visa application. Complete your registration first, then contact us with your details and we'll issue the letter.",
      },
      {
        q: "Are discounted hotel rates available?",
        a: "We have negotiated special GovTech rates at several hotels near the venue across a range of budgets. Browse options and rates on the Accommodation page.",
      },
    ],
  },
  {
    category: "On-site Experience",
    items: [
      {
        q: "Is the venue accessible?",
        a: "Yes. The venue is wheelchair accessible. If you have specific accessibility requirements, note them during registration or contact us in advance and our team will make arrangements.",
      },
      {
        q: "Can I exhibit or sponsor?",
        a: "We offer a range of exhibition booths and sponsorship tiers. Explore packages on the Exhibition and Sponsorship pages, or apply directly through the forms there.",
      },
      {
        q: "What is the Code of Conduct?",
        a: "All attendees, speakers, sponsors, and staff are expected to follow our Code of Conduct, which ensures a safe, respectful, and inclusive environment for everyone. Please review it before attending.",
      },
    ],
  },
];

export default function FAQ() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <h1 className="text-5xl font-black font-serif text-sidebar mb-4">Frequently Asked Questions</h1>
        <p className="text-xl text-muted-foreground mb-12">
          Everything you need to know about attending GovTech Smart Cities 2026. Can't find your answer?{" "}
          <a href="mailto:govtechsmartcities@gmail.com" className="text-primary font-medium hover:underline">
            Get in touch
          </a>
          .
        </p>

        <div className="space-y-12">
          {FAQ_GROUPS.map((group) => (
            <section key={group.category}>
              <h2 className="text-2xl font-bold font-serif text-sidebar mb-4">{group.category}</h2>
              <Accordion type="single" collapsible className="w-full">
                {group.items.map((item, idx) => (
                  <AccordionItem key={idx} value={`${group.category}-${idx}`}>
                    <AccordionTrigger className="text-left font-semibold text-foreground">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
        </div>

        <div className="mt-16 bg-sidebar rounded-2xl p-8 md:p-10 text-center">
          <h2 className="text-2xl font-bold font-serif text-white mb-3">Still have questions?</h2>
          <p className="text-white/70 mb-6 max-w-xl mx-auto">
            Our team is happy to help with registration, travel, sponsorship, or speaking enquiries.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="mailto:govtechsmartcities@gmail.com"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Contact Us
            </a>
            <Link
              href="/call-for-speakers"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Apply to Speak
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
