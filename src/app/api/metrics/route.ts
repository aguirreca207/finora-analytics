import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { fallbackMetrics, revenueSeries, acquisitionSeries, benchmarkSeries } from "@/data/finance";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const metrics = await prisma.metric.findMany({
      where: { userId: session.user.id },
      orderBy: { recordedAt: "desc" }
    });

    return NextResponse.json({
      metrics: metrics.length
        ? metrics.map((metric) => ({
            label: metric.label,
            value: Number(metric.value),
            previous: Number(metric.previous),
            kind: metric.kind
          }))
        : fallbackMetrics,
      revenueSeries,
      acquisitionSeries,
      benchmarkSeries
    });
  } catch {
    return NextResponse.json({
      metrics: fallbackMetrics,
      revenueSeries,
      acquisitionSeries,
      benchmarkSeries
    });
  }
}
