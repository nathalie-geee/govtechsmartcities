import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Users, Globe, Mic, Building2, Ticket } from "lucide-react";
import { Link } from "wouter";
import NewsletterSignup from "@/components/NewsletterSignup";

import logoPath from "@assets/GovTechSmartCities_LOGO_1_1782278443923.png";
import logoNoBgPath from "@assets/GovTechSmartCities_LOGO_NOBG.png";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        {/* Themed background: smart city / AI-powered gradient */}
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full"
            style={{
              background: `
                radial-gradient(ellipse at 20% 50%, #008C95 0%, transparent 50%),
                radial-gradient(ellipse at 80% 20%, #005A9E 0%, transparent 50%),
                radial-gradient(ellipse at 60% 80%, #3FAE49 0%, transparent 40%),
                linear-gradient(135deg, #0A1F44 0%, #0d2a5e 40%, #0A1F44 100%)
              `,
            }}
          />
          {/* Grid overlay for tech/smart city feel */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `
                linear-gradient(rgba(0,140,149,0.4) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0,140,149,0.4) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />
          {/* Subtle radial glow in center */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-sidebar/60" />
        </div>

        <div className="container mx-auto px-4 md:px-8 relative z-20 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 pt-8">

            {/* Left: large white logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex-shrink-0 flex items-center justify-center"
            >
              <img
                src={logoNoBgPath}
                alt="GovTech Smart Cities"
                className="w-56 h-56 md:w-72 md:h-72 lg:w-[400px] lg:h-[400px] object-contain"
                style={{
                  filter: "brightness(0) invert(1) drop-shadow(0 0 40px rgba(63,174,73,0.4))",
                }}
              />
            </motion.div>

            {/* Right: text content */}
            <div className="flex-1 min-w-0">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-6"
                style={{ color: "#C8FF5A" }}
              >
                A summit on the future of the civic state
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-white/75 mb-10 leading-relaxed"
              >
                Convening leaders from government, industry, academia, and civil society to explore how emerging technologies advance the public good — for one focused day in San Francisco.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-6 mb-10"
              >
                <div className="flex items-center gap-3 text-white">
                  <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md">
                    <Calendar className="text-accent" size={22} />
                  </div>
                  <div>
                    <p className="text-xs text-white/60 uppercase tracking-wider font-semibold">Date</p>
                    <p className="font-semibold">October 6, 2026</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-white">
                  <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md">
                    <MapPin className="text-accent" size={22} />
                  </div>
                  <div>
                    <p className="text-xs text-white/60 uppercase tracking-wider font-semibold">Location</p>
                    <p className="font-semibold">San Francisco</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="flex flex-wrap gap-4">
                  <a href="/#pre-register">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 text-lg rounded-full">
                      Pre-Registration <ArrowRight className="ml-2" />
                    </Button>
                  </a>
                  <Link href="/sponsorship">
                    <Button size="lg" variant="outline" className="bg-transparent hover:bg-white/10 text-white border-white/40 font-bold h-14 px-8 text-lg rounded-full">
                      Partner with the Summit
                    </Button>
                  </Link>
                  <Link href="/program">
                    <Button size="lg" variant="outline" className="bg-transparent hover:bg-white/10 text-white border-white/40 font-bold h-14 px-8 text-lg rounded-full">
                      View Program
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Calendar, stat: "1 Day", label: "Focused, High-Impact Format" },
              { icon: Globe, stat: "6 Themes", label: "From AI to Civic Innovation" },
              { icon: Users, stat: "4 Sectors", label: "Government, Industry, Academia, Civil Society" },
              { icon: Building2, stat: "1 City", label: "San Francisco — a Global Innovation Hub" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex p-4 rounded-2xl bg-secondary/10 text-secondary mb-4">
                  <item.icon size={32} />
                </div>
                <h3 className="text-4xl font-black font-serif text-foreground mb-2">{item.stat}</h3>
                <p className="text-muted-foreground font-medium uppercase tracking-wider text-sm">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why This Summit Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-black font-serif text-sidebar mb-8 text-center">Why This Summit</h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                People have been building cities for close to ten thousand years. Aristotle once
                reasoned humans &ldquo;remain together for the sake of the good life.&rdquo; This paradigm
                remains true especially now, as the tools for enhancing living conditions develop
                faster than most institutions can absorb.
              </p>
              <p>
                GovTech Smart Cities Conference is where that argument gets deconstructed:
                government, industry, and the people — in the same room, on equal footing —
                ideating, debating, and creating innovative solutions for systems that need to
                modernize. The discussions we are curating here — about artificial intelligence,
                data, mobility, and public money — are shaping the trajectory of the future. That
                is why we invite you to join us.
              </p>
              <p>
                Aligned with SDG 17 — the UN goal prioritizing the need for government, industry,
                and civil society to share technology and solve public problems anchored in shared
                human goals — we measure the summit by what comes out of it afterward. We seek to
                explore how emerging technologies advance the public good.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Speakers Section */}
      <section id="pre-register" className="py-24 bg-white scroll-mt-24">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black font-serif text-sidebar mb-6">World-Class Speakers</h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-5 bg-white border border-border rounded-3xl px-8 md:px-12 py-10 shadow-sm"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Mic className="text-primary" size={32} />
              </div>
              <p className="text-2xl font-bold text-sidebar">Speaker lineup coming soon</p>
              <p className="text-muted-foreground">
                We're confirming an exceptional roster of speakers. Be the first to know the moment they're announced.
              </p>
              <div className="w-full max-w-md pt-2">
                <NewsletterSignup source="home-speakers" />
              </div>
              <p className="text-sm text-muted-foreground pt-1">
                Want to be on stage?{" "}
                <Link href="/call-for-speakers" className="text-primary font-medium hover:underline">
                  Apply to speak
                </Link>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Themes Section */}
      <section className="py-24 bg-sidebar text-sidebar-foreground">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black font-serif text-white mb-6">Conference Themes</h2>
            <p className="text-lg text-sidebar-foreground/80">Exploring the intersection of technology, policy, and public impact across six critical domains.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Artificial Intelligence in Gov",
              "Smart Cities & Infrastructure",
              "FinTech for Financial Inclusion",
              "Digital Public Infrastructure",
              "Civic Innovation",
              "Public-Private Partnerships"
            ].map((theme, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors cursor-pointer group"
              >
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors text-primary group-hover:text-white">
                  <ArrowRight size={24} className="-rotate-45 group-hover:rotate-0 transition-transform" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{theme}</h3>
                <p className="text-sidebar-foreground/70 text-sm">Discover policies, frameworks, and real-world implementations scaling globally.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent -skew-x-12 translate-x-20" />

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="bg-sidebar rounded-3xl p-8 md:p-16 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-accent to-primary" />

            <h2 className="text-3xl md:text-5xl font-black font-serif text-white mb-6">Be Part of Shaping the Future.</h2>
            <p className="text-xl text-sidebar-foreground/80 mb-10 max-w-2xl mx-auto">
              Join public-sector, industry, academic, and civil-society leaders in San Francisco to build technology that serves the public good.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="/#pre-register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-10 text-lg rounded-full w-full sm:w-auto">
                  <Ticket className="mr-2" size={20} /> Pre-Registration
                </Button>
              </a>
              <Link href="/sponsorship">
                <Button size="lg" variant="outline" className="bg-transparent hover:bg-white/10 text-white border-white/30 font-bold h-14 px-10 text-lg rounded-full w-full sm:w-auto">
                  Become a Sponsor
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
