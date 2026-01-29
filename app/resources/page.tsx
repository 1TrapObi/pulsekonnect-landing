import Link from "next/link";

import { ResourcesTabs } from "@/components/resources/ResourcesTabs";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";

export default function ResourcesPage() {
  return (
    <div className="bg-white">
      <Section className="bg-gradient-to-b from-white to-[var(--color-primary-50)]">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">Resources</h1>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              Guides, templates, and examples to help your agency generate more leads, recruit faster, and reduce billing errors.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <ResourcesTabs />

          <div className="mt-12 rounded-2xl border border-border bg-white p-6 md:p-8">
            <div className="text-lg font-semibold">Want a tailored walkthrough?</div>
            <div className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Book a demo and we’ll share a recommended implementation plan based on your agency size and goals.
            </div>
            <div className="mt-6">
              <Link href="/contact">
                <Button variant="primary" size="md" aria-label="Book a demo">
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
