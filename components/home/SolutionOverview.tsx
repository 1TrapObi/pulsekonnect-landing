"use client";

import {
  Bot,
  FileCheck,
  Package,
  TrendingUp,
  Users,
  type LucideIcon,
  Check,
} from "lucide-react";
import { motion } from "framer-motion";

import { Card } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { fadeInUp, staggerChildren } from "@/lib/animations";
import { HOME_SOLUTION_MODULES } from "@/lib/constants";

const iconMap: Record<(typeof HOME_SOLUTION_MODULES)[number]["icon"], LucideIcon> = {
  TrendingUp,
  Users,
  FileCheck,
  Package,
  Bot,
};

export function SolutionOverview() {
  return (
    <Section className="relative">
      <Container>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <motion.div {...fadeInUp} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            One Platform. Five Powerful Solutions.
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
            Replace your disconnected tools with one integrated system designed for healthcare operations.
          </p>
        </motion.div>

        <motion.div
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {HOME_SOLUTION_MODULES.map((m) => {
            const Icon = iconMap[m.icon];
            return (
              <motion.div key={m.title} variants={fadeInUp}>
                <Card className="h-full border border-transparent transition-transform hover:scale-[1.01] hover:border-primary hover:shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold">{m.title}</h3>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {m.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
                        <Check className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
