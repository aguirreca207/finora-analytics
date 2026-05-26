import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const transactions = await prisma.transaction.findMany({
    where: { userId: session.user.id },
    orderBy: { occurredAt: "desc" },
    take: 12
  });

  return NextResponse.json({
    transactions: transactions.map((transaction) => ({
      id: transaction.id,
      merchant: transaction.merchant,
      category: transaction.category,
      amount: Number(transaction.amount),
      status: transaction.status,
      occurredAt: transaction.occurredAt
    }))
  });
}
