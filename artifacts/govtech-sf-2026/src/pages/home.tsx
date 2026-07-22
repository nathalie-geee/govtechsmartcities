import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Users, Globe, Mic, Building2, Ticket } from "lucide-react";
import { Link } from "wouter";

import heroLogoPath from "@assets/Govtech_(2)_1784624132304.png";
import svptaLogoPath from "@assets/SVPTA_no_bg.png";
import { tracks, TRACKS_TAGLINE } from "@/data/tracks";
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Promo Video Section */}
      <section className="bg-sidebar pt-16">
        <video
          className="w-full h-auto block"
          src={`${import.meta.env.BASE_URL}govtech-promo.mp4`}
          autoPlay
          loop
          muted
          playsInline
          aria-label="GovTech Smart Cities 2026 promotional video"
        />
      </section>

      {/* Hero Section */}
      <section className="relative flex items-center overflow-hidden">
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
          <div className="py-12 md:py-16 flex flex-col items-center text-center">
            {/* Logo above headline */}
            <motion.img
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              src={heroLogoPath}
              alt="GovTech Smart Cities"
              className="w-56 md:w-72 h-auto object-contain mb-10"
              style={{
                filter: "drop-shadow(0 0 40px rgba(63,174,73,0.4))",
              }}
            />

            {/* Headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-8 max-w-4xl"
              style={{ color: "#C8FF5A" }}
            >
              A summit on the future of the civic state
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed max-w-2xl"
            >
              Conveying leaders from government, industry, academia, and civil society to explore how emerging technologies advance the public good.
            </motion.p>

            {/* Date & Location */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap justify-center gap-8 mb-12"
            >
              <div className="flex items-center gap-4 text-white text-left">
                <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md">
                  <Calendar className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-wider font-semibold">Date</p>
                  <p className="font-semibold text-lg">October 6, 2026</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-white text-left">
                <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md">
                  <MapPin className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-wider font-semibold">Location</p>
                  <p className="font-semibold text-lg">San Francisco War Memorial</p>
                </div>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link href="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 text-lg rounded-full">
                  Pre-Registration <ArrowRight className="ml-2" />
                </Button>
              </Link>
              <Link href="/sponsorship">
                <Button size="lg" variant="outline" className="bg-transparent hover:bg-white/10 text-white border-white/40 font-bold h-14 px-8 text-lg rounded-full">
                  Partner with the Summit
                </Button>
              </Link>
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
              { icon: Building2, stat: "Select", label: "Industry-Defining Vendors" }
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

      {/* Building the Next Generation of Cities */}
      <section className="pt-24 pb-16 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-black font-serif text-sidebar mb-10 text-center">
              The Future of Civic Innovation
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Governments have more access to technology, research, and innovation today than at any other time in
                history. At the same time, the expectations placed on public institutions have never been greater.
                People expect government services that are responsive, accessible, secure, and capable of adapting to a
                world changing at an unprecedented pace.
              </p>
              <p className="text-xl font-semibold text-sidebar">The technology exists.</p>
              <p>
                Across industry, universities, research institutions, startups, established companies, and nonprofit
                organizations, remarkable work is underway. Artificial intelligence, digital infrastructure, robotics,
                intelligent transportation, digital health, cybersecurity, digital trust, and connected systems are
                changing what governments can accomplish and how communities can be served.
              </p>
              <p className="text-xl font-semibold text-sidebar">The challenge is implementation.</p>
              <p>
                How does a city discover technologies it never knew existed? How does a founder with a transformative
                solution navigate government? How does a researcher move an idea beyond the laboratory? How do
                successful pilot programs become long-term public infrastructure? How do governments and innovators
                build trust before they build contracts?
              </p>
              <p className="font-semibold text-sidebar">GovTech Smart Cities was created to explore those questions.</p>
              <p>
                On October 6, 2026, leaders from across California, the United States, and around the world will gather
                in San Francisco to examine the future of civic innovation—not simply by discussing what is possible,
                but by demonstrating what is already working and identifying what comes next.
              </p>
              <p>
                The conference brings together the people building, funding, deploying, governing, and studying the
                technologies shaping tomorrow's public services. It is a place where government learns from innovators,
                innovators gain a clearer understanding of government, and partnerships begin around shared challenges
                and measurable outcomes.
              </p>
              <p>
                The program explores the responsible deployment of artificial intelligence, digital infrastructure,
                healthcare and longevity, mobility, housing, robotics, cybersecurity, digital trust, constituent
                services, public-private partnerships, digital asset allocation and the policies and practices that
                move innovation from concept to implementation.
              </p>
              <p>
                The challenge facing government is increasingly one of discovery. Thousands of companies are building
                technologies that could improve public services. Few know how to engage government, and governments
                cannot evaluate solutions they never encounter. GovTech Smart Cities exists to close that distance and
                bridge it as intelligent technology is built for smart cities.
              </p>
            </div>

            {/* Our Mission — quote box */}
            <motion.blockquote
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative mt-14 bg-sidebar text-sidebar-foreground rounded-2xl px-8 py-10 md:px-14 md:py-12 shadow-lg border-l-4 border-primary"
            >
              <span className="absolute -top-6 left-8 text-7xl font-serif text-primary leading-none select-none" aria-hidden="true">
                &ldquo;
              </span>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary mb-6">Our Mission</p>
              <div className="space-y-5 text-lg md:text-xl text-sidebar-foreground/90 leading-relaxed italic">
                <p>
                  GovTech Smart Cities is built on a simple premise: the future of civic innovation will be determined
                  not by the technologies we invent, but by the technologies we choose to responsibly deploy in the
                  public interest.
                </p>
                <p>That future is built through collaboration.</p>
              </div>
            </motion.blockquote>

            <div className="mt-14 flex flex-col items-center">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground mb-6">Hosted by</p>
              <a
                href="https://www.svproptech.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-opacity hover:opacity-80"
                data-testid="link-svpta"
              >
                <img
                  src={svptaLogoPath}
                  alt="Silicon Valley PropTech Association"
                  className="w-72 md:w-96 h-auto object-contain"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Speakers Section */}
      <section className="py-24 bg-white">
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
              <p className="text-2xl font-bold text-sidebar">Speaker selection in progress</p>
              <Link href="/register" className="text-primary font-semibold hover:underline flex items-center gap-2">
                Submit a proposal <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tracks Section */}
      <section className="py-24 bg-sidebar text-sidebar-foreground">
        <div className="container mx-auto px-4 md:px-8 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black font-serif text-white mb-6">Conference Tracks</h2>
            <p className="text-lg text-sidebar-foreground/80">{TRACKS_TAGLINE}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tracks.map((track, i) => (
              <motion.div
                key={track.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors"
              >
                <span className="inline-flex w-10 h-10 items-center justify-center rounded-full bg-primary/20 text-primary font-black mb-5">
                  {i + 1}
                </span>
                <h3 className="text-xl font-bold text-white mb-2">{track.name}</h3>
                <p className="text-sidebar-foreground/70 text-sm mb-4">{track.framing}</p>
                <ul className="space-y-2">
                  {track.subtracks.map((sub) => (
                    <li key={sub} className="flex items-start gap-3 text-sm text-sidebar-foreground/90">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {sub}
                    </li>
                  ))}
                </ul>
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
              Join thousands of global leaders in San Francisco to build technology that heals the world.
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
