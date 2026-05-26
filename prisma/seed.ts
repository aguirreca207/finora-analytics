import { PrismaClient, MetricKind, TransactionStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const metricSeed = [
  ["Revenue", 128420, 116200, MetricKind.REVENUE],
  ["Users", 18420, 16980, MetricKind.USERS],
  ["Subscriptions", 7240, 6920, MetricKind.SUBSCRIPTIONS],
  ["Growth", 18.7, 14.2, MetricKind.GROWTH],
  ["Churn", 2.4, 3.1, MetricKind.CHURN],
  ["Conversion", 9.8, 8.6, MetricKind.CONVERSION],
  ["Active sessions", 1284, 1110, MetricKind.ACTIVE_SESSIONS]
] as const;

const merchants = [
  "Aurum Commerce",
  "Northstar Labs",
  "Velvet Studio",
  "Orbit Cloud",
  "Nova AI",
  "Lumen Pay",
  "Atlas SaaS",
  "Signal Market"
];

async function main() {
  const passwordHash = await bcrypt.hash("Finora2026!", 12);

  const user = await prisma.user.upsert({
    where: { email: "camila@finora.dev" },
    update: {},
    create: {
      name: "Camila Andrea Aguirre",
      email: "camila@finora.dev",
      passwordHash,
      role: "ADMIN"
    }
  });

  await prisma.metric.deleteMany({ where: { userId: user.id } });
  await prisma.transaction.deleteMany({ where: { userId: user.id } });

  const now = new Date();
  await prisma.metric.createMany({
    data: metricSeed.map(([label, value, previous, kind], index) => ({
      userId: user.id,
      label,
      value,
      previous,
      kind,
      period: "30d",
      recordedAt: new Date(now.getTime() - index * 86400000)
    }))
  });

  await prisma.transaction.createMany({
    data: Array.from({ length: 36 }).map((_, index) => ({
      userId: user.id,
      merchant: merchants[index % merchants.length],
      category: ["SaaS", "E-commerce", "Services", "AI", "Cloud"][index % 5],
      amount: Math.round((850 + index * 137 + (index % 4) * 420) * 100) / 100,
      status: [TransactionStatus.PAID, TransactionStatus.PENDING, TransactionStatus.FAILED][
        index % 9 === 0 ? 2 : index % 5 === 0 ? 1 : 0
      ],
      occurredAt: new Date(now.getTime() - index * 86400000)
    }))
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
