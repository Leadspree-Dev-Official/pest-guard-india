import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, ShieldCheck, Phone } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container-tight flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-forest hover:text-forest/90 transition-colors">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-forest text-forest-foreground">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-display font-bold leading-tight tracking-tight">EcoGuard</span>
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">Pest Control India</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeProps={{ className: "text-forest bg-forest/5" }}
              className="rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+918000123456"
            className="flex items-center gap-1.5 text-sm font-medium text-foreground/80 hover:text-forest transition-colors"
          >
            <Phone className="h-4 w-4" />
            +91 8000-123-456
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full bg-forest px-5 py-2 text-sm font-semibold text-forest-foreground shadow-sm transition-colors hover:bg-forest/90"
          >
            Book Inspection
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md md:hidden text-foreground hover:bg-accent"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-border md:hidden">
          <nav className="container-tight flex flex-col gap-1 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                activeProps={{ className: "text-forest bg-forest/5" }}
                className="rounded-md px-3 py-2.5 text-base font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-forest-foreground transition-colors hover:bg-forest/90"
            >
              Book Free Inspection
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
