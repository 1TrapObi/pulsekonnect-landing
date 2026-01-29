import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { DemoRequestForm } from "@/components/contact/DemoRequestForm";
import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";

export default function ContactPage() {
  return (
    <div className="bg-white">
      <Section className="bg-gradient-to-b from-white to-[var(--color-primary-50)]">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">Book a Demo</h1>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              Tell us about your agency and we’ll show you how PulseKonnect drives more leads, faster hiring, and fewer billing errors.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/pricing">
                <Button variant="outline" size="md" aria-label="View pricing">
                  View Pricing
                </Button>
              </Link>
              <Link href="/features">
                <Button variant="secondary" size="md" aria-label="Explore features">
                  Explore Features
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Request a Demo</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
                We typically respond within 1 business day.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Lead capture + follow-up automation",
                  "Recruitment pipeline visibility",
                  "Billing oversight and alerts",
                  "Dashboards for owners and admins",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
                    <div className="text-sm text-[var(--color-text-secondary)]">{item}</div>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-xl border border-border bg-white p-6">
                <div className="text-sm font-semibold">Prefer email?</div>
                <div className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  Send us a note at <span className="font-semibold">hello@pulsekonnect.com</span>
                </div>
              </div>
            </div>

            <div>
              <DemoRequestForm />
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
