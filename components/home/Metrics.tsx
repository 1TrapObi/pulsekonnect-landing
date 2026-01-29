"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { fadeInUp, staggerChildren } from "@/lib/animations";

type Metric = {
  label: string;
  value: string;
  sublabel: string;
};

const METRICS: Metric[] = [
  { value: "50+", label: "Qualified Leads", sublabel: "Per Month" },
  { value: "5–7 Days", label: "Hire Caregivers", sublabel: "Not Weeks" },
  { value: "$0", label: "Billing Rejections", sublabel: "Save Thousands" },
];

function useInViewOnce<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current || inView) return;
    const el = ref.current;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setInView(true);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  return { ref, inView };
}

function CountUp({ target }: { target: number }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setValue(Math.round(target * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return <>{value}</>;
}

export function Metrics() {
  const { ref, inView } = useInViewOnce<HTMLDivElement>();

  const computed = useMemo(() => {
    return METRICS.map((m) => {
      if (m.value.endsWith("+")) {
        const n = Number(m.value.replace("+", ""));
        return { ...m, numeric: n, suffix: "+" } as const;
      }
      if (m.value.startsWith("$")) {
        const n = Number(m.value.replace("$", ""));
        return { ...m, numeric: n, prefix: "$" } as const;
      }
      return { ...m } as const;
    });
  }, []);

  return (
    <Section className="bg-gradient-to-b from-[var(--color-primary-50)] to-[var(--color-primary-100)]">
      <Container>
        <motion.div {...fadeInUp} viewport={{ once: true }}>
          <h2 className="text-3xl font-bold md:text-4xl">Real Results from Real Agencies</h2>
        </motion.div>

        <motion.div
          ref={ref}
          className="mt-10 grid gap-6 md:grid-cols-3"
          variants={staggerChildren}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {computed.map((m) => (
            <motion.div key={m.label} variants={fadeInUp} className="rounded-2xl bg-white p-8 shadow-md">
              <div className="text-5xl font-bold">
                {"numeric" in m ? (
                  <>
                    {"prefix" in m ? m.prefix : null}
                    {inView ? <CountUp target={m.numeric} /> : m.numeric}
                    {"suffix" in m ? m.suffix : null}
                  </>
                ) : (
                  m.value
                )}
              </div>
              <div className="mt-2 text-sm font-semibold">{m.label}</div>
              <div className="text-sm text-[var(--color-text-secondary)]">{m.sublabel}</div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </Section>
  );
}
