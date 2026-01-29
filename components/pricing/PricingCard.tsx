import Link from "next/link";
import { Check } from "lucide-react";

import { Button } from "@/components/shared/Button";
import { Card } from "@/components/shared/Card";

type PricingTier = {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
};

type PricingCardProps = {
  tier: PricingTier;
};

export function PricingCard({ tier }: PricingCardProps) {
  return (
    <Card
      className={
        "relative h-full border " +
        (tier.popular
          ? "border-[var(--color-primary-500)] shadow-xl"
          : "border-border") +
        " " +
        (tier.popular ? "md:scale-[1.03]" : "")
      }
    >
      {tier.popular ? (
        <div className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
          Most Popular
        </div>
      ) : null}

      <div className="flex flex-col">
        <div className="text-lg font-semibold">{tier.name}</div>
        <div className="mt-2 text-3xl font-bold tracking-tight">{tier.price}</div>
        <div className="mt-2 text-sm text-[var(--color-text-secondary)]">
          {tier.description}
        </div>

        <ul className="mt-6 space-y-3">
          {tier.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
              <Check className="mt-0.5 h-4 w-4 text-primary" aria-hidden="true" />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Link href={tier.name === "Starter" ? "/contact" : "/contact"}>
            <Button
              className={"w-full" + (tier.popular ? " shadow-md" : "")}
              variant={tier.popular ? "primary" : "outline"}
              size="md"
              aria-label={tier.cta}
            >
              {tier.cta}
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}
