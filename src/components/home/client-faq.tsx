import { Container } from "@/components/ui/container";
import {
  CardSplitAccordion,
  type SplitAccordionItem,
} from "@/components/ui/card-split-accordion";

const FAQS: SplitAccordionItem[] = [
  {
    id: "timeline",
    question: "How long does a typical build take?",
    answer:
      "Standard bespoke web projects and business platforms are typically scoped, designed, and deployed in 1 to 2 weeks. Custom applications and complex platforms depend on feature depth, with milestone sprints defined clearly up front.",
  },
  {
    id: "payment",
    question: "What is your payment structure?",
    answer:
      "Our starter package begins at ₹7,000 with a transparent 50% advance (₹3,500) to commence development, and the remaining 50% balance due upon your review and approved launch.",
  },
  {
    id: "ownership",
    question: "Do I truly get 100% ownership of the code?",
    answer:
      "Yes, absolutely. We hand over the complete Git repository, production build scripts, assets, and DNS configuration. You are never locked into proprietary subscriptions or agency silos.",
  },
  {
    id: "stack",
    question: "What stack do you build with?",
    answer:
      "We specialize in modern, high-speed technologies: Next.js, React 19, TypeScript, Tailwind CSS, Node.js, and edge deployment platforms like Vercel and Cloudflare.",
  },
];

export function ClientFAQ() {
  return (
    <section className="relative py-28 border-b border-white/[0.08] bg-[#070708]">
      <Container className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20 items-start">
        <div>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-white">
            Frequently asked questions.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/60 leading-relaxed">
            Have a different question or specific technical requirement? Reach out directly and we&apos;ll help you sort it out.
          </p>
        </div>

        <CardSplitAccordion items={FAQS} defaultOpenIndex={0} />
      </Container>
    </section>
  );
}
