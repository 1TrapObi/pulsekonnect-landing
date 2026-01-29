"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

import { Card } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { fadeInUp } from "@/lib/animations";
import { HOME_TESTIMONIALS } from "@/lib/constants";

export function Testimonials() {
  const slides = useMemo(() => HOME_TESTIMONIALS, []);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [slides.length]);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  const current = slides[index];

  return (
    <Section className="relative">
      <Container>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <motion.div {...fadeInUp} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">What Our Customers Say</h2>
        </motion.div>

        <div className="relative mt-10">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={prev}
            className="absolute left-0 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-white p-2 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 md:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={next}
            className="absolute right-0 top-1/2 hidden translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-white p-2 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 md:inline-flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <motion.div key={index} {...fadeInUp} viewport={{ once: true }}>
            <Card className="mx-auto max-w-3xl">
              <div className="flex items-center gap-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-4 text-lg leading-relaxed">“{current.quote}”</p>
              <div className="mt-6">
                <div className="text-sm font-semibold">{current.author}</div>
                <div className="text-sm text-[var(--color-text-secondary)]">
                  {current.title} · {current.company}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`Go to testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={
                      "h-2 w-2 rounded-full transition-colors " +
                      (i === index ? "bg-primary" : "bg-gray-300 hover:bg-gray-400")
                    }
                  />
                ))}
              </div>
            </Card>
          </motion.div>

          <div className="mt-6 flex items-center justify-center gap-3 md:hidden">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={prev}
              className="inline-flex items-center justify-center rounded-full border border-border bg-white p-2 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={next}
              className="inline-flex items-center justify-center rounded-full border border-border bg-white p-2 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
