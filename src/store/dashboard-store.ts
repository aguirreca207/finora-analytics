"use client";

import { create } from "zustand";

type DateRange = "7d" | "30d" | "90d" | "12m";

type DashboardState = {
  range: DateRange;
  query: string;
  metric: string;
  setRange: (range: DateRange) => void;
  setQuery: (query: string) => void;
  setMetric: (metric: string) => void;
};

export const useDashboardStore = create<DashboardState>((set) => ({
  range: "30d",
  query: "",
  metric: "Revenue",
  setRange: (range) => set({ range }),
  setQuery: (query) => set({ query }),
  setMetric: (metric) => set({ metric })
}));
