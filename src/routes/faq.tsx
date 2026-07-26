import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CTA } from "@/components/CTA";
import { ChevronDown, HelpCircle } from "lucide-react";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Pest Control FAQs - EcoGuard India" },
      { name: "description", content: "Find answers to common pest control questions about safety, pricing, treatment types, and warranties in India." },
      { property: "og:title", content: "Pest Control FAQs - EcoGuard India" },
      { property: "og:description", content: "Find answers to common pest control questions about safety, pricing, treatment types, and warranties in India." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FAQPage,
});

const faqs = [
  {
    question: "Are your pest control treatments safe for children and pets?",
    answer: "Yes. We use WHO-approved, low-toxicity products and apply them according to strict safety protocols. For households with babies, pets, or chemical sensitivities, we also offer eco-friendly and botanical treatment options. Our technicians will advise you on any temporary precautions before treatment.",
  },
  {
    question: "How much does pest control cost in India?",
    answer: "Pricing depends on the type of pest, size of the property, level of infestation, and treatment method. A standard residential cockroach or ant treatment typically starts from a few thousand rupees, while termite treatments are priced based on built-up area. We provide a free, no-obligation quote after inspection.",
  },
  {
    question: "How long does a pest control treatment take?",
    answer: "Most residential treatments take 45 minutes to 2 hours depending on the service and property size. Termite and commercial treatments may take longer. We will give you an accurate time estimate when you book.",
  },
  {
    question: "Do I need to leave the house during treatment?",
    answer: "For most general pest control services, you do not need to leave. We may ask you to stay away from treated areas for 2-4 hours until surfaces dry. For fumigation or heavy infestations, our team will advise you in advance.",
  },
  {
    question: "Do you offer a warranty or follow-up service?",
    answer: "Yes. Most of our treatments include a warranty period and free re-service if pests return within that window. Annual maintenance contracts are also available for long-term protection.",
  },
  {
    question: "Which cities do you serve?",
    answer: "We currently serve Delhi NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, and several tier-2 cities. Contact us to confirm service availability in your location.",
  },
  {
    question: "How do I prepare my home before treatment?",
    answer: "Preparation is usually minimal. We may ask you to clear kitchen countertops, store food items, and move pets and their belongings to a safe area. Our team will share a simple checklist when confirming your appointment.",
  },
  {
    question: "What pests do you treat?",
    answer: "We treat cockroaches, ants, termites, rodents, bed bugs, mosquitoes, flies, spiders, wood borers, and other common pests found in Indian homes and businesses. If you are unsure what pest you have, we can identify it during the free inspection.",
  },
];

function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="w-full gradient-hero section-padding">
          <div className="container-tight">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold text-forest uppercase tracking-wider">FAQ</span>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-3">
                Frequently asked questions
              </h1>
              <p className="text-lg text-muted-foreground mt-4">
                Everything you need to know about booking, safety, and our pest control treatments in India.
              </p>
            </div>
          </div>
        </section>

        <section className="w-full section-padding bg-background">
          <div className="container-tight max-w-3xl">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border bg-card overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    aria-expanded={openIndex === index}
                  >
                    <span className="flex items-center gap-3 text-base font-semibold text-foreground">
                      <HelpCircle className="h-5 w-5 shrink-0 text-forest" />
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted-foreground transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                    />
                  </button>
                  {openIndex === index && (
                    <div className="px-5 pb-5">
                      <p className="text-sm text-muted-foreground leading-relaxed pl-8">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-2xl bg-forest/5 border border-forest/10 p-8 text-center">
              <h2 className="text-2xl font-display font-bold text-foreground mb-2">Still have questions?</h2>
              <p className="text-muted-foreground mb-5">
                Our support team is happy to help you choose the right service or prepare for your visit.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-forest px-6 py-3 text-base font-semibold text-forest-foreground transition-colors hover:bg-forest/90"
              >
                Contact us
              </a>
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </div>
  );
}
