import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Users, Globe, Mic, Building2, Ticket } from "lucide-react";
import { Link } from "wouter";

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
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 pt-8">

            {/* Left: text content */}
            <div className="flex-1 min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground backdrop-blur-sm mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span className="text-sm font-semibold tracking-wide uppercase">Shaping what's next</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-4 font-serif"
              >
                GovTech Smart Cities{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">2026</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-xl md:text-2xl font-semibold text-accent mb-5 leading-snug"
              >
                Rapidly deploying civic innovation in an AI-powered world
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-white/75 mb-10 leading-relaxed"
              >
                Conveying leaders from government, industry, academia, and civil society to explore how emerging technologies advance the public good.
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
                <Link href="/register">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 text-lg rounded-full">
                    Pre-Registration <ArrowRight className="ml-2" />
                  </Button>
                </Link>
              </motion.div>
            </div>

            {/* Right: large white logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="flex-shrink-0 flex items-center justify-center"
            >
              <img
                src={logoNoBgPath}
                alt="GovTech Smart Cities"
                className="w-64 h-64 md:w-80 md:h-80 lg:w-[420px] lg:h-[420px] object-contain"
                style={{
                  filter: "brightness(0) invert(1) drop-shadow(0 0 40px rgba(63,174,73,0.4))",
                }}
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, stat: "5,000+", label: "Global Attendees" },
              { icon: Mic, stat: "150+", label: "Expert Speakers" },
              { icon: Globe, stat: "80+", label: "Countries Represented" },
              { icon: Building2, stat: "120+", label: "GovTech Exhibitors" }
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

      {/* Speakers Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-black font-serif text-sidebar mb-6">World-Class Speakers</h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex flex-col items-center gap-4 bg-white border border-border rounded-3xl px-12 py-10 shadow-sm"
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Mic className="text-primary" size={32} />
              </div>
              <p className="text-2xl font-bold text-sidebar">Speakers to be announced</p>
              <p className="text-muted-foreground">Stay tuned — we'll be revealing our speaker lineup soon.</p>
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

            <h2 className="text-3xl md:text-5xl font-black font-serif text-white mb-6">Be Part of the Future.</h2>
            <p className="text-xl text-sidebar-foreground/80 mb-10 max-w-2xl mx-auto">
              Join thousands of global leaders at the birthplace of the UN Charter to build technology that heals the world.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-10 text-lg rounded-full w-full sm:w-auto">
                  <Ticket className="mr-2" size={20} /> Pre-Registration
                </Button>
              </Link>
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
