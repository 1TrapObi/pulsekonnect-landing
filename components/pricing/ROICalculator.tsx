"use client";

import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { type Resolver, useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { Container } from "@/components/shared/Container";
import { Section } from "@/components/shared/Section";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const roiSchema = z.object({
  currentLeads: z.coerce.number().min(0),
  currentDays: z.coerce.number().min(0),
  monthlyErrors: z.coerce.number().min(0),
});

type RoiFormData = z.infer<typeof roiSchema>;

function formatCurrency(value: number) {
  return value.toLocaleString(undefined, { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

export function ROICalculator() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<RoiFormData>({
    resolver: zodResolver(roiSchema) as unknown as Resolver<RoiFormData>,
    mode: "onChange",
    defaultValues: {
      currentLeads: 3,
      currentDays: 21,
      monthlyErrors: 5,
    },
  });

  const [result, setResult] = useState<{
    total: number;
    lead: number;
    recruitment: number;
    billing: number;
  } | null>(null);

  const onSubmit = (data: RoiFormData) => {
    const lead = Math.max(0, 50 - data.currentLeads) * 200;
    const recruitment = Math.max(0, data.currentDays - 7) * 150;
    const billing = Math.max(0, data.monthlyErrors) * 500;
    const total = lead + recruitment + billing;
    setResult({ total, lead, recruitment, billing });
  };

  const fields = useMemo(
    () => [
      {
        name: "currentLeads" as const,
        label: "Current monthly leads",
      },
      {
        name: "currentDays" as const,
        label: "Current hiring time in days",
      },
      {
        name: "monthlyErrors" as const,
        label: "Monthly billing errors",
      },
    ],
    []
  );

  return (
    <Section className="bg-[var(--color-primary-50)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Calculate Your Savings</h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)] md:text-lg">
              Estimate the monthly savings PulseKonnect can unlock by improving lead flow, reducing hiring time, and preventing billing errors.
            </p>

            <Card className="mt-8 border border-border">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {fields.map((f) => {
                  const id = `roi-${f.name}`;
                  return (
                    <div key={f.name}>
                      <Label htmlFor={id}>{f.label}</Label>
                      <Input
                        id={id}
                        type="number"
                        inputMode="numeric"
                        min={0}
                        className="mt-2"
                        {...register(f.name)}
                      />
                      {errors[f.name] ? (
                        <p className="mt-2 text-sm text-red-600">{errors[f.name]?.message}</p>
                      ) : null}
                    </div>
                  );
                })}

                <Button
                  type="submit"
                  className="w-full"
                  variant="primary"
                  size="md"
                  disabled={!isValid || isSubmitting}
                >
                  Calculate Savings
                </Button>
              </form>
            </Card>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Results</h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              These are simple estimates using the assumptions in your spec.
            </p>

            <div className="mt-6 grid gap-6">
              <Card className="border border-border">
                <div className="text-sm font-semibold text-[var(--color-text-secondary)]">Estimated Monthly Savings</div>
                <div className="mt-2 text-4xl font-bold tracking-tight">
                  {result ? formatCurrency(result.total) : "$0"}
                </div>

                <div className="mt-6 grid gap-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--color-text-secondary)]">Lead generation improvement</span>
                    <span className="font-semibold">{result ? formatCurrency(result.lead) : "$0"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--color-text-secondary)]">Faster recruitment</span>
                    <span className="font-semibold">{result ? formatCurrency(result.recruitment) : "$0"}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[var(--color-text-secondary)]">Reduced billing errors</span>
                    <span className="font-semibold">{result ? formatCurrency(result.billing) : "$0"}</span>
                  </div>
                </div>
              </Card>

              <Card className="border border-border">
                <div className="text-sm font-semibold">Assumptions</div>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--color-text-secondary)]">
                  <li>Lead value: (50 - current leads) × $200 per lead</li>
                  <li>Recruitment: (current days - 7) × $150 per day saved</li>
                  <li>Billing: monthly errors × $500 per error prevented</li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
