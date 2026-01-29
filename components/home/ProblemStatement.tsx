"use client";

import {
  AlertCircle,
  FileSearch,
  Network,
  type LucideIcon,
  UserSearch,
} from "lucide-react";
import { motion } from "framer-motion";

import { Card } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { fadeInUp, staggerChildren } from "@/lib/animations";
import { HOME_PROBLEMS } from "@/lib/constants";

const iconMap: Record<(typeof HOME_PROBLEMS)[number]["icon"], LucideIcon> = {
  FileSearch,
  UserSearch,
  AlertCircle,
  Network,
};

export function ProblemStatement() {
  return (
    <Section className="relative bg-gray-50">
      <Container>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <motion.div {...fadeInUp} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            The Challenges You Face Every Day
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
            Manual processes and disconnected systems make it hard to grow—especially when your team is already stretched thin.
          </p>
        </motion.div>

        <motion.div
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {HOME_PROBLEMS.map((p) => {
            const Icon = iconMap[p.icon];
            return (
              <motion.div key={p.title} variants={fadeInUp}>
                <Card className="h-full border border-transparent hover:border-primary">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                        {p.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </Section>
  );
}
