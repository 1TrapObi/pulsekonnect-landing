import Link from "next/link";

import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";

export default function AboutPage() {
  return (
    <div className="bg-white">
      <Section className="bg-gradient-to-b from-white to-[var(--color-primary-50)]">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">About PulseKonnect</h1>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              PulseKonnect helps home care agencies scale with a single operating system for lead generation, recruitment, billing, and insights.
            </p>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Our Story</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[var(--color-text-secondary)]">
                <p>
                  Home care agencies are expected to deliver exceptional care while juggling fragmented tools across marketing, hiring, scheduling, and billing.
                  We built PulseKonnect to simplify operations, improve visibility, and drive sustainable growth.
                </p>
                <p>
                  Our focus is simple: help agencies win more business, hire better caregivers, and protect revenue—without adding complexity.
                </p>
              </div>

              <div className="mt-10">
                <h3 className="text-lg font-semibold">Mission</h3>
                <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  Empower home care agencies with modern automation and insights so they can deliver better care at scale.
                </p>
              </div>
            </div>

            <div className="grid gap-6">
              {[{
                title: "Clarity",
                description: "One dashboard for the metrics that matter—leads, hiring, billing, and operations.",
              },
              {
                title: "Speed",
                description: "Automation that reduces cycle times from weeks to days.",
              },
              {
                title: "Trust",
                description: "Reliable workflows that protect revenue and improve compliance.",
              }].map((v) => (
                <Card key={v.title} className="border border-border">
                  <div className="text-sm font-semibold">{v.title}</div>
                  <div className="mt-2 text-sm text-[var(--color-text-secondary)]">{v.description}</div>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-[var(--color-primary-50)]">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Ready to see PulseKonnect in action?</h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              Book a demo and we’ll walk through a plan tailored to your agency.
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
    </div>
  );
}
