import Link from "next/link";

import { PricingCard } from "@/components/pricing/PricingCard";
import { PricingFAQ } from "@/components/pricing/PricingFAQ";
import { ROICalculator } from "@/components/pricing/ROICalculator";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { PRICING_TIERS } from "@/lib/constants";

export default function PricingPage() {
  return (
    <div className="bg-white">
      <Section className="bg-gradient-to-b from-white to-[var(--color-primary-50)]">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">Simple, Transparent Pricing</h1>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              Choose the plan that fits your agency's needs. All plans include core features with no hidden fees.
            </p>
          </div>
        </Container>
      </Section>

      <Section className="relative">
        <Container>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <div className="grid gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => (
              <PricingCard key={tier.name} tier={{ ...tier, features: [...tier.features] }} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-sm text-[var(--color-text-secondary)]">
              Not sure which plan fits? We'll recommend the best option based on your goals.
            </p>
            <div className="mt-4 flex justify-center">
              <Link href="/contact">
                <Button variant="secondary" size="md" aria-label="Book a demo">
                  Book a Demo
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <ROICalculator />
      <PricingFAQ />
    </div>
  );
}
