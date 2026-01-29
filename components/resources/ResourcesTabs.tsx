"use client";

import { useMemo, useState } from "react";

import { Card } from "@/components/shared/Card";

type TabKey = "blog" | "help-center";

type Tab = {
  key: TabKey;
  label: string;
};

export function ResourcesTabs() {
  const tabs = useMemo<Tab[]>(
    () => [
      { key: "blog", label: "Blog" },
      { key: "help-center", label: "Help Center" },
    ],
    []
  );

  const [active, setActive] = useState<TabKey>("blog");

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => {
          const isActive = active === t.key;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setActive(t.key)}
              className={
                "rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 " +
                (isActive
                  ? "border-[var(--color-primary-500)] bg-[var(--color-primary-50)] text-[var(--color-text-primary)]"
                  : "border-border bg-white text-[var(--color-text-secondary)] hover:bg-muted")
              }
              aria-pressed={isActive}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        {active === "blog" ? (
          <div className="grid gap-6 md:grid-cols-2">
            {["Lead Generation Playbook", "Hiring in 5–7 Days", "Billing Error Prevention", "Operations Dashboard KPIs"].map(
              (title) => (
                <Card key={title} className="border border-border">
                  <div className="text-sm font-semibold">{title}</div>
                  <div className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    Placeholder article preview. We’ll publish guides, templates, and best practices for home care agency growth.
                  </div>
                </Card>
              )
            )}
          </div>
        ) : null}

        {active === "help-center" ? (
          <div className="space-y-6">
            {["Getting started", "User roles & permissions", "Integrations", "Troubleshooting"].map((title) => (
              <Card key={title} className="border border-border">
                <div className="text-sm font-semibold">{title}</div>
                <div className="mt-2 text-sm text-[var(--color-text-secondary)]">
                  Placeholder help center section. We’ll add step-by-step documentation, videos, and FAQs.
                </div>
              </Card>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
