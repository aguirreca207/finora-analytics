export type Metric = {
  label: string;
  value: number;
  previous: number;
  kind: string;
};

export type Transaction = {
  id: string;
  merchant: string;
  category: string;
  amount: number;
  status: "PAID" | "PENDING" | "FAILED";
  occurredAt: string;
};

export type MetricsResponse = {
  metrics: Metric[];
  revenueSeries: Array<{ month: string; revenue: number; expenses: number; profit: number }>;
  acquisitionSeries: Array<{ channel: string; value: number }>;
  benchmarkSeries: Array<{ name: string; sessions: number; conversion: number }>;
};

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (!response.ok) {
    throw new Error("Unable to load Finora data");
  }

  return response.json() as Promise<T>;
}

export function getMetrics(range: string) {
  return getJson<MetricsResponse>(`/api/metrics?range=${range}`);
}

export function getTransactions(query: string) {
  return getJson<{ transactions: Transaction[] }>(`/api/transactions?q=${encodeURIComponent(query)}`);
}
