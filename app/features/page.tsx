import Link from "next/link";

import { FeatureSection } from "@/components/features/FeatureSection";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { FEATURES } from "@/lib/constants";

export default function FeaturesPage() {
  return (
    <div className="bg-white">
      <Section className="bg-gradient-to-b from-white to-[var(--color-primary-50)]">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
              Purpose-Built for Healthcare Operations
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              Every feature is designed to solve real operational challenges—so your agency can scale faster with fewer tools and less manual work.
            </p>
            <div className="mt-8 flex justify-center">
              <Link href="/contact">
                <Button variant="primary" size="md" aria-label="Book a demo">
                  Book a Demo
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {FEATURES.map((f) => (
        <FeatureSection
          key={f.id}
          title={f.title}
          problem={f.problem}
          features={[...f.features]}
          roiMetric={f.roiMetric}
          imagePosition={f.imagePosition}
          icon={f.icon}
        />
      ))}

      <Section className="relative bg-gray-50">
        <Container>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Ready to Transform Your Operations?</h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              See how PulseKonnect can streamline your workflows and unlock growth.
            </p>
            <div className="mt-8 flex justify-center">
              <Link href="/contact">
                <Button variant="primary" size="lg" aria-label="Book a demo">
                  Book a Demo
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
