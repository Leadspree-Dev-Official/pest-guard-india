import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTA } from "@/components/CTA";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact EcoGuard India - Book a Free Pest Inspection" },
      { name: "description", content: "Contact EcoGuard India for pest control services, quotes, or to book a free inspection. Call, WhatsApp, or fill in our form." },
      { property: "og:title", content: "Contact EcoGuard India - Book a Free Pest Inspection" },
      { property: "og:description", content: "Contact EcoGuard India for pest control services, quotes, or to book a free inspection. Call, WhatsApp, or fill in our form." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const contactInfo = [
  { icon: Phone, label: "Phone", value: "+91 8000-123-456", href: "tel:+918000123456" },
  { icon: Mail, label: "Email", value: "hello@ecoguard.in", href: "mailto:hello@ecoguard.in" },
  { icon: MapPin, label: "Office", value: "12B Green Park, New Delhi, 110016", href: "#" },
  { icon: Clock, label: "Working Hours", value: "Mon - Sat: 8:00 AM - 8:00 PM", href: "#" },
];

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", city: "", service: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="w-full gradient-hero section-padding">
          <div className="container-tight">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold text-forest uppercase tracking-wider">Contact</span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
                Book a free inspection today
              </h1>
              <p className="text-lg text-muted-foreground mt-4">
                Tell us about your pest problem and we will get back to you with a free quote and inspection slot within 24 hours.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full section-padding bg-background">
          <div className="container-tight">
            <div className="grid lg:grid-cols-5 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <div>
                  <h2 className="text-2xl font-display font-bold text-foreground mb-4">Get in touch</h2>
                  <p className="text-muted-foreground">
                    Have a question or urgent pest issue? Our team is available by phone, WhatsApp, or email. We typically respond within a few hours.
                  </p>
                </div>
                <div className="space-y-4">
                  {contactInfo.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      className="flex items-start gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-forest/30"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                        <item.icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                        <p className="text-base font-semibold text-foreground">{item.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="rounded-2xl bg-card p-6 md:p-8 border border-border card-shadow">
                  {submitted ? (
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-forest/10 text-forest mb-4">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <h3 className="text-2xl font-display font-bold text-foreground">Thank you!</h3>
                      <p className="text-muted-foreground mt-2 max-w-sm">
                        We have received your request. Our team will call you shortly to confirm your inspection slot.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-medium text-foreground">Full name</label>
                          <input
                            id="name"
                            type="text"
                            required
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                            placeholder="Your name"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="phone" className="text-sm font-medium text-foreground">Phone number</label>
                          <input
                            id="phone"
                            type="tel"
                            required
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                            placeholder="+91 98765 43210"
                          />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div className="space-y-2">
                          <label htmlFor="email" className="text-sm font-medium text-foreground">Email</label>
                          <input
                            id="email"
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                            placeholder="you@example.com"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="city" className="text-sm font-medium text-foreground">City</label>
                          <input
                            id="city"
                            type="text"
                            required
                            value={form.city}
                            onChange={(e) => setForm({ ...form, city: e.target.value })}
                            className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                            placeholder="e.g. Mumbai"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="service" className="text-sm font-medium text-foreground">Service needed</label>
                        <select
                          id="service"
                          required
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value })}
                          className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                        >
                          <option value="">Select a service</option>
                          <option value="residential">Residential Pest Control</option>
                          <option value="commercial">Commercial Pest Control</option>
                          <option value="termite">Termite Control</option>
                          <option value="rodent">Rodent Management</option>
                          <option value="mosquito">Mosquito Control</option>
                          <option value="bedbug">Bed Bug Treatment</option>
                          <option value="cockroach">Cockroach & Ant Control</option>
                          <option value="eco">Eco-Friendly Treatment</option>
                          <option value="other">Other / Not sure</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium text-foreground">Message</label>
                        <textarea
                          id="message"
                          rows={4}
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          className="w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring resize-none"
                          placeholder="Tell us about your pest problem..."
                        />
                      </div>
                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-base font-semibold text-forest-foreground transition-colors hover:bg-forest/90"
                      >
                        <Send className="h-4 w-4" />
                        Request Free Inspection
                      </button>
                      <p className="text-xs text-muted-foreground text-center">
                        By submitting, you agree to our privacy policy. We will only use your details to respond to your request.
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </div>
  );
}
