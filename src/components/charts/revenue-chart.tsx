"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";

type RevenueChartProps = {
  data: Array<{ month: string; revenue: number; expenses: number; profit: number }>;
};

export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-start justify-between">
        <div>
          <CardTitle>Revenue intelligence</CardTitle>
          <p className="mt-2 text-sm text-muted">Revenue, expenses and profit velocity.</p>
        </div>
        <span className="rounded-full border border-[var(--border)] px-3 py-1 text-xs text-muted">Live curve</span>
      </CardHeader>
      <CardContent>
        <div className="h-[330px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ left: -18, right: 8, top: 12 }}>
              <defs>
                <linearGradient id="revenueGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#43B8BA" stopOpacity={0.42} />
                  <stop offset="100%" stopColor="#43B8BA" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="profitGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#EB6E25" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="#EB6E25" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(156,163,175,0.14)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} tickFormatter={(value) => `$${Number(value) / 1000}k`} />
              <Tooltip
                cursor={{ stroke: "#43B8BA", strokeOpacity: 0.24 }}
                contentStyle={{
                  border: "1px solid var(--border)",
                  background: "var(--background)",
                  borderRadius: 16,
                  boxShadow: "0 20px 60px rgba(0,0,0,.22)"
                }}
                formatter={(value) => formatCurrency(Number(value))}
              />
              <Area type="monotone" dataKey="revenue" stroke="#43B8BA" strokeWidth={3} fill="url(#revenueGradient)" />
              <Area type="monotone" dataKey="profit" stroke="#EB6E25" strokeWidth={3} fill="url(#profitGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
