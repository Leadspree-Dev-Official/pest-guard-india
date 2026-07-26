import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTA } from "@/components/CTA";
import { ShieldCheck, Leaf, Users, Award, Heart, Target, Clock, Phone } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About EcoGuard India - Modern Pest Control Company" },
      { name: "description", content: "Learn about EcoGuard India, our mission, values, and team of certified pest control professionals serving homes and businesses across India." },
      { property: "og:title", content: "About EcoGuard India - Modern Pest Control Company" },
      { property: "og:description", content: "Learn about EcoGuard India, our mission, values, and team of certified pest control professionals serving homes and businesses across India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "25,000+", label: "Homes Treated" },
  { value: "500+", label: "Business Clients" },
  { value: "150+", label: "Certified Technicians" },
];

const values = [
  { icon: ShieldCheck, title: "Safety First", desc: "Every treatment is planned around the people and pets who live or work in the space." },
  { icon: Leaf, title: "Eco-Conscious", desc: "We use low-toxicity, WHO-approved products and offer botanical options wherever possible." },
  { icon: Users, title: "People-Focused", desc: "Our technicians are trained, verified, and committed to respectful service." },
  { icon: Award, title: "Quality Assured", desc: "We back our work with warranties, follow-ups, and transparent reporting." },
];

const team = [
  { name: "Vikram Mehta", role: "Founder & CEO", initials: "VM" },
  { name: "Dr. Sunita Rao", role: "Technical Director", initials: "SR" },
  { name: "Arjun Nair", role: "Operations Head", initials: "AN" },
  { name: "Pooja Desai", role: "Customer Success Lead", initials: "PD" },
];

function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="w-full gradient-hero section-padding">
          <div className="container-tight">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold text-forest uppercase tracking-wider">About Us</span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
                Modern pest control, rooted in Indian homes
              </h1>
              <p className="text-lg text-muted-foreground mt-4">
                EcoGuard India was founded with a simple belief: pest control should be safe, effective, and respectful of the people it protects.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full section-padding bg-background">
          <div className="container-tight">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <h2 className="text-3xl font-display font-bold text-foreground">Our story</h2>
                <p className="text-muted-foreground leading-relaxed">
                  What started as a small team in Delhi has grown into a trusted pest control partner for thousands of Indian families and businesses. We understand the unique challenges of Indian climates, construction styles, and urban pest pressures.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, EcoGuard India operates across major metros and tier-2 cities with a network of certified technicians, modern equipment, and a commitment to eco-friendly practices. Whether it is a compact apartment, a sprawling villa, or a busy restaurant, we bring the same care and professionalism to every job.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Heart className="h-4 w-4 text-clay" /> Family-owned values
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Target className="h-4 w-4 text-clay" /> Results-driven approach
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Clock className="h-4 w-4 text-clay" /> On-time service guarantee
                  </div>
                </div>
              </div>
              <div className="rounded-2xl bg-card p-8 border border-border card-shadow">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-3xl md:text-4xl font-display font-bold text-forest">{stat.value}</p>
                      <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full section-padding bg-sand/50">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-sm font-semibold text-forest uppercase tracking-wider">Our Values</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
                What drives us every day
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <div key={value.title} className="rounded-2xl bg-card p-6 border border-border text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest/10 text-forest mb-4">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full section-padding bg-background">
          <div className="container-tight">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-sm font-semibold text-forest uppercase tracking-wider">Our Team</span>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mt-2">
                Meet the people behind EcoGuard
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <div key={member.name} className="rounded-2xl bg-card p-6 border border-border text-center">
                  <div className="mx-auto h-20 w-20 rounded-full bg-forest text-forest-foreground flex items-center justify-center text-xl font-bold mb-4">
                    {member.initials}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                  <p className="text-sm text-muted-foreground">{member.role}</p>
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
