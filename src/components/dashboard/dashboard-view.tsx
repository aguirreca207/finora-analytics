"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { getMetrics, getTransactions } from "@/services/dashboard";
import { fallbackMetrics, revenueSeries, acquisitionSeries, benchmarkSeries } from "@/data/finance";
import { useDashboardStore } from "@/store/dashboard-store";
import { MetricCard } from "@/components/cards/metric-card";
import { FilterBar } from "@/components/dashboard/filter-bar";
import { RevenueChart } from "@/components/charts/revenue-chart";
import { AcquisitionChart } from "@/components/charts/acquisition-chart";
import { ActivityChart } from "@/components/charts/activity-chart";
import { TransactionTable } from "@/components/dashboard/transaction-table";
import { ShowcaseCard } from "@/components/dashboard/showcase-card";

export function DashboardView() {
  const range = useDashboardStore((state) => state.range);
  const query = useDashboardStore((state) => state.query);
  const metric = useDashboardStore((state) => state.metric);

  const metricsQuery = useQuery({
    queryKey: ["metrics", range],
    queryFn: () => getMetrics(range),
    retry: false
  });

  const transactionsQuery = useQuery({
    queryKey: ["transactions", query],
    queryFn: () => getTransactions(query),
    retry: false
  });

  const data = metricsQuery.data ?? {
    metrics: fallbackMetrics,
    revenueSeries,
    acquisitionSeries,
    benchmarkSeries
  };

  const activeMetric = useMemo(
    () => data.metrics.find((item) => item.label === metric) ?? data.metrics[0],
    [data.metrics, metric]
  );

  return (
    <div className="pt-6">
      <FilterBar />

      <motion.section
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.055 }
          }
        }}
        className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        {data.metrics.slice(0, 4).map((item) => (
          <MetricCard key={item.label} metric={item} active={item.label === activeMetric.label} />
        ))}
      </motion.section>

      <section className="mt-4 grid gap-4 xl:grid-cols-[1.4fr_.8fr]">
        <RevenueChart data={data.revenueSeries} />
        <ShowcaseCard />
      </section>

      <section className="mt-4 grid gap-4 xl:grid-cols-[.88fr_1.12fr]">
        <AcquisitionChart data={data.acquisitionSeries} />
        <ActivityChart data={data.benchmarkSeries} />
      </section>

      <section className="mt-4">
        <TransactionTable
          transactions={transactionsQuery.data?.transactions ?? []}
          loading={transactionsQuery.isLoading}
        />
      </section>
    </div>
  );
}
