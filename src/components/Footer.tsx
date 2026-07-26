import { Link } from "@tanstack/react-router";
import { ShieldCheck, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from "lucide-react";

const serviceLinks = [
  { to: "/services", label: "Residential Pest Control" },
  { to: "/services", label: "Commercial Pest Control" },
  { to: "/services", label: "Termite Control" },
  { to: "/services", label: "Rodent Management" },
  { to: "/services", label: "Mosquito Control" },
];

const companyLinks = [
  { to: "/about", label: "About Us" },
  { to: "/faq", label: "FAQs" },
  { to: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="w-full bg-forest text-forest-foreground">
      <div className="container-tight section-padding">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-forest-foreground">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest-foreground text-forest">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-display font-bold leading-tight" data-brand-text="business-name">EcoGuard</span>
                <span className="text-[10px] font-medium uppercase tracking-wider text-forest-foreground/80">Pest Control India</span>
              </div>
            </Link>
            <p className="text-sm text-forest-foreground/80 max-w-xs">
              Modern, eco-friendly pest control solutions for Indian homes and businesses. Safe for families, pets, and the planet.
            </p>
            <div className="flex items-center gap-3">
              <a href="#" className="rounded-full bg-forest-foreground/10 p-2 hover:bg-forest-foreground/20 transition-colors" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-full bg-forest-foreground/10 p-2 hover:bg-forest-foreground/20 transition-colors" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-full bg-forest-foreground/10 p-2 hover:bg-forest-foreground/20 transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-forest-foreground/90 mb-4">Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-forest-foreground/80 hover:text-forest-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-forest-foreground/90 mb-4">Company</h3>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-forest-foreground/80 hover:text-forest-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-forest-foreground/90 mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-forest-foreground/80">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span data-brand-text="address">12B Green Park, New Delhi, Delhi 110016, India</span>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-forest-foreground/80">
                <Phone className="h-4 w-4 shrink-0" />
                <a href="tel:+918000123456" className="hover:text-forest-foreground transition-colors" data-brand-text="phone">+91 8000-123-456</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-forest-foreground/80">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:hello@ecoguard.in" className="hover:text-forest-foreground transition-colors">hello@ecoguard.in</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-forest-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-forest-foreground/70">
          <p>&copy; {new Date().getFullYear()} EcoGuard Pest Control India. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-forest-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-forest-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
        <div className="mt-4 text-center text-sm text-forest-foreground/70">
          Developer: Aniruddha Das | Developed by LeadSpree Business Solutions
        </div>
      </div>
    
          <div className="mt-8">
            <a href="/admin" className="text-sm hover:underline transition">🔑 Admin Console</a>
          </div>
    </footer>
  );
}
