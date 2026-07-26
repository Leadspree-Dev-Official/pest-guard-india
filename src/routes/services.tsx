import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTA } from "@/components/CTA";
import {
  Home,
  Building2,
  Bug,
  MousePointer2,
  Droplets,
  Sprout,
  Flame,
  BedDouble,
  Antenna,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Pest Control Services - EcoGuard India" },
      { name: "description", content: "Explore residential, commercial, termite, rodent, mosquito, and eco-friendly pest control services across India." },
      { property: "og:title", content: "Pest Control Services - EcoGuard India" },
      { property: "og:description", content: "Explore residential, commercial, termite, rodent, mosquito, and eco-friendly pest control services across India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const serviceDetails = [
  {
    icon: Home,
    title: "Residential Pest Control",
    short: "Complete home protection from common pests.",
    full: "Our residential service covers cockroaches, ants, spiders, flies, and other common household pests. We use targeted gel baits, residual sprays, and crack-and-crevice treatments that are safe for children and pets.",
    features: ["Kitchen, bathroom, and living area treatment", "Pet-safe product options", "Quarterly maintenance plans", "Same-day service available"],
  },
  {
    icon: Building2,
    title: "Commercial Pest Control",
    short: "HACCP-compliant pest management for businesses.",
    full: "We protect restaurants, hotels, offices, retail stores, and warehouses with discreet, after-hours service. Our programs include documentation, regular audits, and compliance support for FSSAI and HACCP standards.",
    features: ["After-hours scheduling", "Detailed service reports", "Pest risk audits", "Annual AMC contracts"],
  },
  {
    icon: Bug,
    title: "Termite Control",
    short: "Pre and post-construction termite solutions.",
    full: "Termites can cause serious structural damage. Our termite treatment includes soil treatment, wood treatment, drilling-and-injection, and monitoring stations. We offer multi-year warranties for long-term peace of mind.",
    features: ["Pre-construction soil treatment", "Post-construction drilling & injection", "Wooden structure treatment", "3-10 year warranty options"],
  },
  {
    icon: MousePointer2,
    title: "Rodent Management",
    short: "Humane and effective rodent control.",
    full: "Our Integrated Rodent Management program includes proofing, trapping, baiting, and monitoring. We identify entry points, seal gaps, and place tamper-resistant stations to keep rats and mice out.",
    features: ["Entry point sealing", "Tamper-proof bait stations", "Weekly monitoring", "Odour-free removal"],
  },
  {
    icon: Droplets,
    title: "Mosquito Control",
    short: "Fogging, larviciding, and source reduction.",
    full: "We reduce mosquito populations through a combination of thermal fogging, larviciding, and breeding-source elimination. Ideal for apartments, villas, schools, and large communities.",
    features: ["Thermal fogging", "Larvicide treatment", "Breeding source inspection", "Community-wide programs"],
  },
  {
    icon: BedDouble,
    title: "Bed Bug Treatment",
    short: "Targeted elimination of bed bugs and eggs.",
    full: "Bed bugs spread quickly. Our treatment combines inspection, vacuuming, heat treatment where applicable, and safe insecticide application to mattresses, furniture, and hiding spots.",
    features: ["Mattress and furniture treatment", "Crack and crevice application", "Follow-up inspection", "Discreet service"],
  },
  {
    icon: Antenna,
    title: "Cockroach & Ant Control",
    short: "Gel bait and targeted spray treatments.",
    full: "We use modern gel baiting technology and precision spraying to eliminate cockroaches and ants at their source. Our treatments reach nests and prevent reinfestation.",
    features: ["Gel bait application", "Nest targeting", "Odour-free options", "Kitchen-safe formulations"],
  },
  {
    icon: Sprout,
    title: "Eco-Friendly Treatment",
    short: "Plant-based, low-toxicity solutions.",
    full: "For families with babies, pets, or chemical sensitivities, we offer eco-friendly options using plant-based and botanical formulations. Effective against pests while minimising environmental impact.",
    features: ["Botanical insecticides", "Pet and child safe", "Low odour", "Recommended for green homes"],
  },
  {
    icon: Flame,
    title: "Wood Borer & General Fumigation",
    short: "Specialised fumigation for stored goods and wood.",
    full: "We provide fumigation services for warehouses, shipping containers, and wooden furniture affected by borers. All fumigation is carried out by licensed technicians with proper safety protocols.",
    features: ["Licensed fumigation", "Container and warehouse treatment", "Wood borer management", "Safety certificates provided"],
  },
];

function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="w-full gradient-hero section-padding">
          <div className="container-tight">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold text-forest uppercase tracking-wider">Services</span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
                Pest control solutions for every Indian space
              </h1>
              <p className="text-lg text-muted-foreground mt-4">
                From studio apartments to large commercial complexes, we design treatments that match your space, pest problem, and safety needs.
              </p>
            </div>
          </div>
        </section>

        {/* Services grid */}
        <section className="w-full section-padding bg-background">
          <div className="container-tight">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {serviceDetails.map((service) => (
                <div
                  key={service.title}
                  className="group flex flex-col rounded-2xl bg-card p-6 border border-border transition-all hover:-translate-y-1 hover:card-shadow-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest/10 text-forest mb-4 transition-colors group-hover:bg-forest group-hover:text-forest-foreground">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">{service.title}</h2>
                  <p className="text-sm text-muted-foreground mb-4">{service.short}</p>
                  <p className="text-sm text-foreground/80 leading-relaxed mb-4 flex-1">{service.full}</p>
                  <ul className="space-y-2 mb-5">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="h-4 w-4 text-leaf mt-0.5 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest/90 transition-colors"
                  >
                    Get a quote <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </div>
  );
}
