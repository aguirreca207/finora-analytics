"use client";

import { CalendarDays, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useDashboardStore } from "@/store/dashboard-store";
import { cn } from "@/lib/utils";

const ranges = [
  { label: "7D", value: "7d" },
  { label: "30D", value: "30d" },
  { label: "90D", value: "90d" },
  { label: "12M", value: "12m" }
] as const;

const metrics = ["Revenue", "Users", "Subscriptions", "Growth", "Churn", "Conversion"];

export function FilterBar() {
  const range = useDashboardStore((state) => state.range);
  const metric = useDashboardStore((state) => state.metric);
  const setRange = useDashboardStore((state) => state.setRange);
  const setMetric = useDashboardStore((state) => state.setMetric);

  return (
    <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <Badge>
          <CalendarDays className="mr-2 h-3.5 w-3.5" />
          Live portfolio demo
        </Badge>
        {metrics.map((item) => (
          <button
            key={item}
            onClick={() => setMetric(item)}
            className={cn(
              "h-9 rounded-full border border-[var(--border)] px-4 text-xs font-semibold transition",
              metric === item ? "bg-foreground text-background" : "bg-surface/50 text-muted hover:text-foreground"
            )}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline">
          <SlidersHorizontal className="h-4 w-4" />
          Advanced filters
        </Button>
        <div className="flex rounded-full border border-[var(--border)] bg-surface/50 p-1 backdrop-blur-xl">
          {ranges.map((item) => (
            <button
              key={item.value}
              onClick={() => setRange(item.value)}
              className={cn(
                "h-9 rounded-full px-3 text-xs font-semibold transition",
                range === item.value ? "bg-foreground text-background" : "text-muted hover:text-foreground"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
