"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { demoFormSchema, type DemoFormData } from "@/lib/validations";

export function DemoRequestForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<DemoFormData>({
    resolver: zodResolver(demoFormSchema),
    mode: "onChange",
    defaultValues: {
      caregiverCount: "1-10",
    },
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const onSubmit = async (data: DemoFormData) => {
    setSubmitted(false);

    setSubmitError(null);

    const res = await fetch("/api/demo-request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      setSubmitError(body?.error ?? "Something went wrong. Please try again.");
      return;
    }

    setSubmitted(true);
    reset({ caregiverCount: "1-10" });
  };

  return (
    <Card className="border border-border">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="firstName">First name</Label>
            <Input id="firstName" className="mt-2" {...register("firstName")} />
            {errors.firstName ? (
              <p className="mt-2 text-sm text-red-600">{errors.firstName.message}</p>
            ) : null}
          </div>

          <div>
            <Label htmlFor="lastName">Last name</Label>
            <Input id="lastName" className="mt-2" {...register("lastName")} />
            {errors.lastName ? (
              <p className="mt-2 text-sm text-red-600">{errors.lastName.message}</p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <Label htmlFor="email">Work email</Label>
            <Input id="email" type="email" className="mt-2" {...register("email")} />
            {errors.email ? (
              <p className="mt-2 text-sm text-red-600">{errors.email.message}</p>
            ) : null}
          </div>

          <div>
            <Label htmlFor="phone">Phone (optional)</Label>
            <Input id="phone" type="tel" className="mt-2" {...register("phone")} />
            {errors.phone ? (
              <p className="mt-2 text-sm text-red-600">{errors.phone.message}</p>
            ) : null}
          </div>
        </div>

        <div>
          <Label htmlFor="companyName">Company / Agency name</Label>
          <Input id="companyName" className="mt-2" {...register("companyName")} />
          {errors.companyName ? (
            <p className="mt-2 text-sm text-red-600">{errors.companyName.message}</p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="caregiverCount">Caregiver count</Label>
          <select
            id="caregiverCount"
            className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            {...register("caregiverCount")}
          >
            <option value="1-10">1-10</option>
            <option value="11-50">11-50</option>
            <option value="50+">50+</option>
          </select>
          {errors.caregiverCount ? (
            <p className="mt-2 text-sm text-red-600">{errors.caregiverCount.message}</p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="challenges">What are you trying to improve? (optional)</Label>
          <textarea
            id="challenges"
            rows={5}
            className="mt-2 w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            placeholder="Example: more qualified leads, faster hiring, fewer billing errors..."
            {...register("challenges")}
          />
          {errors.challenges ? (
            <p className="mt-2 text-sm text-red-600">{errors.challenges.message}</p>
          ) : null}
        </div>

        <Button type="submit" className="w-full" variant="primary" size="md" disabled={!isValid || isSubmitting}>
          Request a Demo
        </Button>

        {submitError ? (
          <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {submitError}
          </div>
        ) : null}

        {submitted ? (
          <div className="rounded-md border border-[var(--color-primary-200)] bg-[var(--color-primary-50)] px-4 py-3 text-sm text-[var(--color-text-secondary)]">
            Thanks — we received your request. We’ll follow up shortly.
          </div>
        ) : null}
      </form>
    </Card>
  );
}
