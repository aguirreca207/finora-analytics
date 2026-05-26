"use client";

import { ArrowUpRight, ReceiptText } from "lucide-react";
import type { Transaction } from "@/services/dashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, formatCurrency } from "@/lib/utils";

type TransactionTableProps = {
  transactions: Transaction[];
  loading?: boolean;
};

const fallbackTransactions: Transaction[] = [
  {
    id: "demo-1",
    merchant: "Stripe revenue batch",
    category: "Subscription",
    amount: 18420,
    status: "PAID",
    occurredAt: new Date().toISOString()
  },
  {
    id: "demo-2",
    merchant: "Cloud infrastructure",
    category: "Operations",
    amount: -2860,
    status: "PENDING",
    occurredAt: new Date().toISOString()
  },
  {
    id: "demo-3",
    merchant: "Enterprise onboarding",
    category: "Sales",
    amount: 9400,
    status: "PAID",
    occurredAt: new Date().toISOString()
  }
];

export function TransactionTable({ transactions, loading }: TransactionTableProps) {
  const rows = transactions.length ? transactions : fallbackTransactions;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Transaction stream</CardTitle>
          <p className="mt-2 text-sm text-muted">Recent financial events across the workspace.</p>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent/12 text-accent">
          <ReceiptText className="h-5 w-5" />
        </span>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-16 rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-[18px] border border-[var(--border)]">
            {rows.map((transaction) => (
              <div
                key={transaction.id}
                className="grid gap-3 border-b border-[var(--border)] bg-background/32 p-4 last:border-b-0 md:grid-cols-[1fr_160px_120px_120px_40px] md:items-center"
              >
                <div>
                  <p className="font-semibold">{transaction.merchant}</p>
                  <p className="mt-1 text-xs text-muted">{transaction.category}</p>
                </div>
                <p className="text-sm text-muted">{new Date(transaction.occurredAt).toLocaleDateString()}</p>
                <span
                  className={cn(
                    "w-fit rounded-full px-3 py-1 text-xs font-semibold",
                    transaction.status === "PAID" && "bg-secondary/12 text-secondary",
                    transaction.status === "PENDING" && "bg-accent/12 text-accent",
                    transaction.status === "FAILED" && "bg-red-500/12 text-red-400"
                  )}
                >
                  {transaction.status}
                </span>
                <p className="font-semibold">{formatCurrency(transaction.amount)}</p>
                <ArrowUpRight className="hidden h-4 w-4 text-muted md:block" />
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
