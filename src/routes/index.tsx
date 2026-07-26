import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTA } from "@/components/CTA";
import heroImage from "@/assets/hero-pest-control.jpg";
import ecoImage from "@/assets/eco-treatment.jpg";
import {
  ShieldCheck,
  Leaf,
  Clock,
  Award,
  Home,
  Building2,
  Bug,
  MousePointer2,
  Droplets,
  Sprout,
  Phone,
  ArrowRight,
  CheckCircle2,
  Star,
  MapPin,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EcoGuard India - Professional Pest Control Services" },
      { name: "description", content: "Eco-friendly pest control for homes and businesses across India. Termite, rodent, mosquito, cockroach, and bed bug treatment with guaranteed results." },
      { property: "og:title", content: "EcoGuard India - Professional Pest Control Services" },
      { property: "og:description", content: "Eco-friendly pest control for homes and businesses across India. Safe, effective, and guaranteed results." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const services = [
  { icon: Home, title: "Residential Pest Control", desc: "Complete protection for apartments, villas, and independent homes." },
  { icon: Building2, title: "Commercial Pest Control", desc: "HACCP-compliant solutions for offices, restaurants, hotels, and warehouses." },
  { icon: Bug, title: "Termite Control", desc: "Pre-construction and post-construction termite treatment with long-term warranty." },
  { icon: MousePointer2, title: "Rodent Management", desc: "Humane rodent proofing and control for kitchens, storage, and basements." },
  { icon: Droplets, title: "Mosquito Control", desc: "Fogging, larviciding, and source reduction for homes and communities." },
  { icon: Sprout, title: "Eco-Friendly Treatment", desc: "Plant-based, low-odour, pet-safe options for sensitive households." },
];

const features = [
  { icon: ShieldCheck, title: "Certified Technicians", desc: "Trained, background-verified, and uniformed professionals at every visit." },
  { icon: Leaf, title: "Eco-Conscious Products", desc: "We choose WHO-approved, low-toxicity formulations safe for children and pets." },
  { icon: Clock, title: "Same-Day Service", desc: "Book before 12 PM and get same-day inspection in most metro cities." },
  { icon: Award, title: "Service Warranty", desc: "Most treatments include a warranty period with free re-service if pests return." },
];

const steps = [
  { step: "01", title: "Free Inspection", desc: "Our expert visits your site, identifies pest entry points and risk areas." },
  { step: "02", title: "Custom Plan", desc: "You receive a transparent quote and tailored treatment plan." },
  { step: "03", title: "Safe Treatment", desc: "We treat the premises using safe, modern equipment and approved chemicals." },
  { step: "04", title: "Follow-Up Care", desc: "Scheduled revisit and monitoring to ensure long-term pest-free living." },
];

const testimonials = [
  { name: "Priya Sharma", location: "Gurugram", text: "EcoGuard cleared a serious cockroach issue in our kitchen within one visit. No smell, no mess, and the technician was very professional." },
  { name: "Rahul Menon", location: "Bengaluru", text: "We signed up for their annual termite plan for our villa. The team was thorough and the warranty gives us peace of mind." },
  { name: "Anita Patel", location: "Mumbai", text: "Best pest control service for our restaurant. They work after hours, follow all hygiene protocols, and keep the place pest-free." },
];

const cities = ["Delhi NCR", "Mumbai", "Bengaluru", "Hyderabad", "Chennai", "Pune", "Kolkata", "Ahmedabad"];

function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative w-full overflow-hidden gradient-hero section-padding">
          <div className="container-tight">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 max-w-xl">
                <div className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-4 py-1.5 text-sm font-medium text-forest">
                  <Leaf className="h-4 w-4" />
                  Eco-friendly pest control for India
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-[1.1]">
                  Protect your home, <span className="text-forest">naturally.</span>
                </h1>
                <p className="text-lg text-muted-foreground">
                  Modern, safe, and effective pest control services for Indian homes and businesses. Trusted by thousands of families across the country.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-base font-semibold text-forest-foreground shadow-sm transition-colors hover:bg-forest/90"
                  >
                    Book Free Inspection
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-accent"
                  >
                    Explore Services
                  </Link>
                </div>
                <div className="flex flex-wrap gap-4 pt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-leaf" /> Safe for kids & pets</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-leaf" /> WHO-approved products</span>
                  <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-leaf" /> Warranty included</span>
                </div>
              </div>
              <div className="relative">
                <div className="relative rounded-3xl overflow-hidden card-shadow">
                  <img
                    src={heroImage}
                    alt="EcoGuard pest control technician inspecting a modern Indian kitchen"
                    className="w-full h-auto object-cover"
                    width={1344}
                    height={768}
                    fetchPriority="high"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 hidden md:block rounded-2xl bg-card p-4 card-shadow">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-forest text-forest-foreground">
                      <Star className="h-5 w-5 fill-current" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">4.9/5 Rating</p>
                      <p className="text-xs text-muted-foreground">2,500+ happy customers</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust bar */}
        <section className="w-full border-y border-border bg-card/50 py-5">
          <div className="container-tight">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Serving across India</span>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                {cities.map((city) => (
                  <span key={city} className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-leaf" /> {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="w-full section-padding bg-background">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-sm font-semibold text-forest uppercase tracking-wider">Our Services</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
                Complete pest protection under one roof
              </h2>
              <p className="text-muted-foreground mt-3">
                From common household pests to complex commercial infestations, we have a solution tailored for Indian conditions.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="group rounded-2xl bg-card p-6 border border-border transition-all hover:-translate-y-1 hover:card-shadow-hover"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest/10 text-forest mb-4 transition-colors group-hover:bg-forest group-hover:text-forest-foreground">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-base font-semibold text-forest hover:text-forest/90 transition-colors"
              >
                View all services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section className="w-full section-padding bg-sand/50">
          <div className="container-tight">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="relative rounded-3xl overflow-hidden card-shadow">
                <img
                  src={ecoImage}
                  alt="Eco-friendly pest control products and equipment"
                  className="w-full h-auto object-cover"
                  width={1024}
                  height={768}
                  loading="lazy"
                />
              </div>
              <div className="space-y-6">
                <span className="text-sm font-semibold text-forest uppercase tracking-wider">Why EcoGuard</span>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                  Safe for your family. Tough on pests.
                </h2>
                <p className="text-muted-foreground">
                  We combine modern pest management science with a deep respect for Indian homes and businesses. Our treatments are designed to eliminate pests while keeping your environment safe.
                </p>
                <div className="grid sm:grid-cols-2 gap-5">
                  {features.map((feature) => (
                    <div key={feature.title} className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-forest-foreground">
                        <feature.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="w-full section-padding bg-background">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-sm font-semibold text-forest uppercase tracking-wider">How It Works</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
                Four simple steps to a pest-free space
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((item) => (
                <div key={item.step} className="relative rounded-2xl bg-card p-6 border border-border">
                  <span className="text-4xl font-display font-bold text-forest/20">{item.step}</span>
                  <h3 className="text-lg font-semibold text-foreground mt-4 mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="w-full section-padding bg-forest/5">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-sm font-semibold text-forest uppercase tracking-wider">Testimonials</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
                Trusted by Indian families
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.name} className="rounded-2xl bg-card p-6 border border-border card-shadow">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-clay text-clay" />
                    ))}
                  </div>
                  <p className="text-foreground/90 leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-forest/10 flex items-center justify-center text-forest font-semibold text-sm">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.location}</p>
                    </div>
                  </div>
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
