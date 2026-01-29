"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@/components/shared/Button";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { fadeInUp } from "@/lib/animations";

export function Hero() {
  return (
    <Section className="bg-gradient-to-b from-white to-[var(--color-primary-50)]">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-2">
          <motion.div {...fadeInUp} viewport={{ once: true }}>
            <h1 className="max-w-xl text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Stop Losing Revenue to Manual Processes
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              PulseKonnect delivers enterprise-grade automation for homecare agencies and behavioral health providers—replacing 8–15 disconnected tools with one unified platform.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/contact">
                <Button variant="primary" size="md" aria-label="Book a demo">
                  Book a Demo
                </Button>
              </Link>
              <Link href="/features">
                <Button variant="secondary" size="md" aria-label="See how it works">
                  See How It Works
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div {...fadeInUp} viewport={{ once: true }}>
            <div className="relative h-[320px] w-full overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5 md:h-[420px]">
              <div className="flex h-full w-full items-center justify-center text-sm font-medium text-[var(--color-text-secondary)]">
                [Dashboard Screenshot]
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
