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
      "Standard websites typically take 1 to 2 weeks. For custom applications, we agree on a timeline after reviewing the features.",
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
      "Yes. We hand over the Git repository, build scripts, assets, and DNS configuration.",
  },
  {
    id: "stack",
    question: "What stack do you build with?",
    answer:
      "We use Next.js, React, TypeScript, Tailwind CSS, and Node.js, with deployment on Vercel or Cloudflare.",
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
            Have another question? Contact us to discuss your requirements.
          </p>
        </div>

        <CardSplitAccordion items={FAQS} defaultOpenIndex={0} />
      </Container>
    </section>
  );
}
