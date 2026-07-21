import { motion } from "framer-motion";
import { Mic, HeartHandshake, Store, Users, Handshake, Code2, Rocket, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const opportunities = [
  {
    icon: Mic,
    title: "Speaking",
    desc: "Share your expertise on stage. Submit a proposal to join leaders shaping the future of civic technology.",
    href: "/register",
    cta: "Submit a proposal",
  },
  {
    icon: HeartHandshake,
    title: "Volunteering",
    desc: "Join the team that makes the summit happen and gain free access to sessions and unmatched networking.",
    href: "/volunteer",
    cta: "Volunteer with us",
  },
  {
    icon: Store,
    title: "Vendor Booth",
    desc: "Showcase your solutions to thousands of government leaders and smart city decision-makers.",
    href: "/register",
    cta: "Pre-register for a booth",
  },
  {
    icon: Users,
    title: "Community Partners",
    desc: "Partner with us to amplify the mission — associations, universities, and civic organizations welcome.",
    href: "/sponsorship",
    cta: "Become a partner",
  },
  {
    icon: Handshake,
    title: "Sponsors",
    desc: "Align your brand with the future of the civic state through tailored sponsorship packages.",
    href: "/sponsorship",
    cta: "View sponsorship",
  },
  {
    icon: Code2,
    title: "Hackathon",
    desc: "Build solutions to real civic challenges alongside technologists, designers, and policy experts.",
    href: "/register",
    cta: "Register interest",
  },
  {
    icon: Rocket,
    title: "Start-up Pitch",
    desc: "Pitch your govtech or smart city startup to investors, city leaders, and industry partners.",
    href: "/register",
    cta: "Register interest",
  },
];

export default function JoinEcosystem() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-black font-serif text-sidebar mb-6">Join the Ecosystem</h1>
          <p className="text-xl text-muted-foreground">
            GovTech Smart Cities is built through collaboration. Find the way you want to participate — on stage,
            behind the scenes, or on the exhibition floor.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="bg-white border border-border rounded-2xl p-8 shadow-sm flex flex-col"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <item.icon className="text-primary" size={28} />
              </div>
              <h2 className="text-xl font-bold text-sidebar mb-3">{item.title}</h2>
              <p className="text-muted-foreground leading-relaxed flex-1">{item.desc}</p>
              <Link
                href={item.href}
                className="mt-6 text-primary font-semibold hover:underline flex items-center gap-2"
                data-testid={`link-ecosystem-${item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
              >
                {item.cta} <ArrowRight size={18} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
