import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, Users, Globe, Mic, Building2, Ticket } from "lucide-react";
import { Link } from "wouter";

import sfWarMemorial from "@/assets/images/sf-war-memorial.jpg";
import speaker1 from "@/assets/images/speaker-1.png";
import speaker2 from "@/assets/images/speaker-2.png";
import speaker3 from "@/assets/images/speaker-3.png";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-sidebar via-sidebar/90 to-sidebar/40 z-10 mix-blend-multiply" />
          <div className="absolute inset-0 bg-sidebar/70 z-10" />
          <img src={sfWarMemorial} alt="San Francisco War Memorial" className="w-full h-full object-cover object-center" />
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-20">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary-foreground backdrop-blur-sm mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm font-semibold tracking-wide uppercase">The Future of Public Good</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-6 font-serif"
            >
              GovTech SF <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-primary">2026</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-sidebar-foreground/90 mb-10 max-w-2xl leading-relaxed"
            >
              Conveying leaders from government, industry, academia, and civil society to explore how emerging technologies advance the public good.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-6 mb-12"
            >
              <div className="flex items-center gap-3 text-white">
                <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md">
                  <Calendar className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/70 uppercase tracking-wider font-semibold">Date</p>
                  <p className="font-semibold text-lg">October 14-16, 2026</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-white">
                <div className="p-3 rounded-xl bg-white/10 backdrop-blur-md">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/70 uppercase tracking-wider font-semibold">Venue</p>
                  <p className="font-semibold text-lg">SF War Memorial</p>
                </div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 text-lg rounded-full">
                  Register Now <ArrowRight className="ml-2" />
                </Button>
              </Link>
              <Link href="/programme">
                <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white/20 font-bold h-14 px-8 text-lg rounded-full backdrop-blur-sm">
                  View Programme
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

      {/* Featured Speakers */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black font-serif text-sidebar mb-4">World-Class Speakers</h2>
              <p className="text-lg text-muted-foreground">Hear from the pioneers who are shaping the future of digital public infrastructure and responsible AI governance.</p>
            </div>
            <Link href="/keynotes">
              <Button variant="outline" className="rounded-full border-sidebar text-sidebar hover:bg-sidebar hover:text-white">
                View All Speakers
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: speaker1, name: "Dr. Elena Rodriguez", title: "Minister of Digital Transformation", org: "Gov of Spain" },
              { img: speaker2, name: "James Chen", title: "Chief Innovation Officer", org: "Global Tech Initiative" },
              { img: speaker3, name: "Prof. Sarah Jenkins", title: "Director of AI Ethics", org: "Stanford University" }
            ].map((speaker, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow group">
                  <div className="aspect-square relative overflow-hidden">
                    <img src={speaker.img} alt={speaker.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-sidebar/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <CardContent className="p-6 bg-white">
                    <h3 className="text-xl font-bold font-serif mb-1">{speaker.name}</h3>
                    <p className="text-primary font-medium mb-1">{speaker.title}</p>
                    <p className="text-sm text-muted-foreground">{speaker.org}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
                  <Ticket className="mr-2" size={20} /> Secure Your Pass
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
