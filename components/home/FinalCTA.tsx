"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { fadeInUp } from "@/lib/animations";

export function FinalCTA() {
  return (
    <Section className="relative bg-gradient-to-b from-white to-[var(--color-primary-100)]">
      <Container>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <motion.div
          {...fadeInUp}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">See PulseKonnect in Action</h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
            Book a personalized demo and discover how we can transform your operations.
          </p>
          <div className="mt-8 flex justify-center">
            <Link href="/contact">
              <Button variant="primary" size="lg" aria-label="Schedule your demo">
                Schedule Your Demo
              </Button>
            </Link>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
