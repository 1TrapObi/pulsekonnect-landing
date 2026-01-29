import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { PRICING_FAQ } from "@/lib/constants";

export function PricingFAQ() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Pricing FAQ</h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
            Quick answers to common questions about onboarding, support, contracts, and integrations.
          </p>

          <Accordion type="single" collapsible className="mt-8">
            {PRICING_FAQ.map((item) => (
              <AccordionItem key={item.question} value={item.question}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Container>
    </Section>
  );
}
