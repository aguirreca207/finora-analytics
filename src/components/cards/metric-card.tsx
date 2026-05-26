"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, CircleDollarSign } from "lucide-react";
import type { Metric } from "@/services/dashboard";
import { Card } from "@/components/ui/card";
import { cn, formatCompact, formatCurrency } from "@/lib/utils";

type MetricCardProps = {
  metric: Metric;
  active?: boolean;
};

export function MetricCard({ metric, active }: MetricCardProps) {
  const diff = metric.value - metric.previous;
  const rate = metric.previous ? (diff / metric.previous) * 100 : 0;
  const isPositive = rate >= 0;
  const value =
    metric.kind === "REVENUE"
      ? formatCurrency(metric.value)
      : ["GROWTH", "CHURN", "CONVERSION"].includes(metric.kind)
        ? `${metric.value}%`
        : formatCompact(metric.value);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: { opacity: 1, y: 0 }
      }}
    >
      <Card className={cn("group overflow-hidden p-5 transition duration-300 hover:-translate-y-1", active && "ring-1 ring-secondary/50")}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-muted">{metric.label}</p>
            <p className="mt-3 text-3xl font-semibold tracking-tight">{value}</p>
          </div>
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-secondary/12 text-secondary transition group-hover:scale-105">
            <CircleDollarSign className="h-5 w-5" />
          </span>
        </div>
        <div className="mt-6 flex items-center justify-between">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold",
              isPositive ? "bg-secondary/12 text-secondary" : "bg-accent/12 text-accent"
            )}
          >
            {isPositive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {Math.abs(rate).toFixed(1)}%
          </span>
          <span className="text-xs text-muted">vs previous</span>
        </div>
      </Card>
    </motion.div>
  );
}
