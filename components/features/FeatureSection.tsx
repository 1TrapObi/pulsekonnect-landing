"use client";

import { motion } from "framer-motion";
import {
  Bot,
  FileCheck,
  Package,
  TrendingUp,
  Users,
  type LucideIcon,
  Check,
} from "lucide-react";

import { Container } from "@/components/shared/Container";
import { fadeInUp } from "@/lib/animations";

type FeatureIconName = "TrendingUp" | "Users" | "FileCheck" | "Package" | "Bot";

type FeatureSectionProps = {
  title: string;
  problem: string;
  features: string[];
  roiMetric: string;
  imagePosition: "left" | "right";
  icon: FeatureIconName;
};

const iconMap: Record<FeatureIconName, LucideIcon> = {
  TrendingUp,
  Users,
  FileCheck,
  Package,
  Bot,
};

export function FeatureSection({
  title,
  problem,
  features,
  roiMetric,
  imagePosition,
  icon,
}: FeatureSectionProps) {
  const Icon = iconMap[icon];
  const imageFirst = imagePosition === "left";

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-2">
          {imageFirst ? (
            <div className="order-1">
              <div className="relative h-[260px] w-full overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5 md:h-[360px]">
                <div className="flex h-full w-full items-center justify-center text-sm font-medium text-[var(--color-text-secondary)]">
                  [{title} Screenshot]
                </div>
              </div>
            </div>
          ) : null}

          <motion.div {...fadeInUp} viewport={{ once: true }} className={imageFirst ? "order-2" : "order-1"}>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary-50)] text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
            </div>

            <p className="mt-4 text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              {problem}
            </p>

            <ul className="mt-6 space-y-3">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
                  <Check className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-xl bg-[var(--color-primary-50)] px-5 py-4">
              <div className="border-l-4 border-primary pl-4 font-semibold">{roiMetric}</div>
            </div>
          </motion.div>

          {!imageFirst ? (
            <div className="order-2">
              <div className="relative h-[260px] w-full overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-black/5 md:h-[360px]">
                <div className="flex h-full w-full items-center justify-center text-sm font-medium text-[var(--color-text-secondary)]">
                  [{title} Screenshot]
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
