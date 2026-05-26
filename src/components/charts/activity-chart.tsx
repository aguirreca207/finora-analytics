"use client";

import { Bar, BarChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type ActivityChartProps = {
  data: Array<{ name: string; sessions: number; conversion: number }>;
};

export function ActivityChart({ data }: ActivityChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Session performance</CardTitle>
        <p className="text-sm text-muted">Traffic and conversion momentum by day.</p>
      </CardHeader>
      <CardContent>
        <div className="h-[260px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ left: -18, right: 8, top: 16 }}>
              <CartesianGrid stroke="rgba(156,163,175,0.14)" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
              <Tooltip
                cursor={{ fill: "rgba(67,184,186,.08)" }}
                contentStyle={{
                  border: "1px solid var(--border)",
                  background: "var(--background)",
                  borderRadius: 16
                }}
              />
              <Bar dataKey="sessions" fill="#176A74" radius={[12, 12, 4, 4]} />
              <Line type="monotone" dataKey="conversion" stroke="#EB6E25" strokeWidth={3} dot={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
