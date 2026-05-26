"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const colors = ["#43B8BA", "#176A74", "#EB6E25", "#F9FAFB", "#9CA3AF"];

type AcquisitionChartProps = {
  data: Array<{ channel: string; value: number }>;
};

export function AcquisitionChart({ data }: AcquisitionChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Acquisition mix</CardTitle>
        <p className="text-sm text-muted">Channel distribution by growth signal.</p>
      </CardHeader>
      <CardContent>
        <div className="grid items-center gap-5 sm:grid-cols-[220px_1fr]">
          <div className="h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} dataKey="value" nameKey="channel" innerRadius={64} outerRadius={94} paddingAngle={4}>
                  {data.map((entry, index) => (
                    <Cell key={entry.channel} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    border: "1px solid var(--border)",
                    background: "var(--background)",
                    borderRadius: 16
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {data.map((item, index) => (
              <div key={item.channel} className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-background/35 p-3">
                <span className="flex items-center gap-3 text-sm">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} />
                  {item.channel}
                </span>
                <span className="font-semibold">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
