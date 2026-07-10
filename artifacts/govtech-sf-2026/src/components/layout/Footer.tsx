import { Link } from "wouter";
import logoPath from "@assets/GovTechSmartCities_LOGO_1_1782278443923.png";
import { Facebook, Twitter, Linkedin, Instagram, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-sidebar text-sidebar-foreground pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="bg-white p-4 rounded-xl inline-block">
              <img src={logoPath} alt="GovTech Smart Cities" className="h-12 object-contain" />
            </div>
            <p className="text-sidebar-foreground/80 leading-relaxed max-w-sm">
              Conveying leaders from government, industry, academia, and civil society to explore how emerging technologies advance the public good.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-sidebar-accent rounded-full hover:bg-primary hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="p-2 bg-sidebar-accent rounded-full hover:bg-primary hover:text-white transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="p-2 bg-sidebar-accent rounded-full hover:bg-primary hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-sidebar-accent rounded-full hover:bg-primary hover:text-white transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold font-serif mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-sidebar-foreground/80 hover:text-primary transition-colors">About the Event</Link></li>
              <li><Link href="/programme" className="text-sidebar-foreground/80 hover:text-primary transition-colors">Programme</Link></li>
              <li><Link href="/keynotes" className="text-sidebar-foreground/80 hover:text-primary transition-colors">Speakers</Link></li>
              <li><Link href="/conference-elements" className="text-sidebar-foreground/80 hover:text-primary transition-colors">Conference Elements</Link></li>
              <li><Link href="/tickets" className="text-sidebar-foreground/80 hover:text-primary transition-colors">Tickets & Registration</Link></li>
              <li><Link href="/faq" className="text-sidebar-foreground/80 hover:text-primary transition-colors">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold font-serif mb-6 text-white">Get Involved</h3>
            <ul className="space-y-3">
              <li><Link href="/call-for-speakers" className="text-sidebar-foreground/80 hover:text-primary transition-colors">Call for Speakers</Link></li>
              <li><Link href="/sponsorship" className="text-sidebar-foreground/80 hover:text-primary transition-colors">Become a Sponsor</Link></li>
              <li><Link href="/exhibition" className="text-sidebar-foreground/80 hover:text-primary transition-colors">Book an Exhibition Booth</Link></li>
              <li><Link href="/volunteer" className="text-sidebar-foreground/80 hover:text-primary transition-colors">Volunteer Opportunities</Link></li>
              <li><Link href="/accommodation" className="text-sidebar-foreground/80 hover:text-primary transition-colors">Accommodation</Link></li>
              <li><Link href="/location" className="text-sidebar-foreground/80 hover:text-primary transition-colors">Location & Travel</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold font-serif mb-6 text-white">Contact & Venue</h3>
            <ul className="space-y-4 text-sidebar-foreground/80">
              <li className="flex gap-3">
                <MapPin className="shrink-0 text-primary mt-1" size={20} />
                <span>
                  <strong>San Francisco</strong><br />
                  United States
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="shrink-0 text-primary" size={20} />
                <a href="mailto:govtechsmartcities@gmail.com" className="hover:text-primary transition-colors">govtechsmartcities@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-sidebar-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-sidebar-foreground/60">
          <p>&copy; 2026 GovTech Smart Cities Conference. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/code-of-conduct" className="hover:text-white transition-colors">Code of Conduct</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
