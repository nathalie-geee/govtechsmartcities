import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import logoPath from "@assets/GovTechSmartCities_LOGO_1_1782278443923.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/about", label: "About" },
    { href: "/programme", label: "Programme" },
    { href: "/keynotes", label: "Speakers" },
    { href: "/conference-elements", label: "Elements" },
    { href: "/tickets", label: "Tickets" },
    { href: "/sponsorship", label: "Sponsorship" },
    { href: "/faq", label: "FAQ" },
  ];

  const mobileExtraLinks = [
    { href: "/call-for-speakers", label: "Call for Speakers" },
    { href: "/exhibition", label: "Exhibition" },
    { href: "/sponsorship", label: "Sponsorship" },
    { href: "/volunteer", label: "Volunteer" },
    { href: "/accommodation", label: "Accommodation" },
    { href: "/location", label: "Location" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3' : 'bg-white py-5'}`}>
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 z-50" data-testid="link-home">
          <img src={logoPath} alt="GovTech Smart Cities Logo" className="h-10 object-contain" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors"
                data-testid={`link-${link.label.toLowerCase()}`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link href="/register" data-testid="link-nav-register">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 shadow-sm rounded-full">
              Pre-Registration
            </Button>
          </Link>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="lg:hidden z-50 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="button-mobile-menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="fixed inset-0 bg-white z-40 flex flex-col pt-24 px-6 gap-6 h-screen overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-2xl font-bold text-foreground hover:text-primary transition-colors border-b border-border/50 pb-4"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-4 mt-4">
              <Link href="/register" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-6 rounded-xl">
                  Pre-Registration
                </Button>
              </Link>
            </div>

            <div className="mt-auto pb-12 flex flex-col gap-4 text-muted-foreground font-medium">
              {mobileExtraLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>{link.label}</Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
