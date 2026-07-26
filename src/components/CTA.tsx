import { Link } from "@tanstack/react-router";
import { Phone, ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="w-full bg-forest py-16 md:py-20">
      <div className="container-tight">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 rounded-3xl bg-forest-foreground/10 p-8 md:p-12 border border-forest-foreground/10">
          <div className="space-y-4 max-w-2xl text-center lg:text-left">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-forest-foreground">
              Ready for a pest-free home?
            </h2>
            <p className="text-lg text-forest-foreground/80">
              Book a free inspection today and get a customised treatment plan. Our experts serve homes and businesses across India.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-foreground px-6 py-3 text-base font-semibold text-forest transition-colors hover:bg-forest-foreground/90"
            >
              Book Free Inspection
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:+918000123456"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-forest-foreground/30 bg-transparent px-6 py-3 text-base font-semibold text-forest-foreground transition-colors hover:bg-forest-foreground/10"
            >
              <Phone className="h-4 w-4" />
              +91 8000-123-456
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
