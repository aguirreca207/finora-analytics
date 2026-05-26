export const revenueSeries = [
  { month: "Jan", revenue: 84000, expenses: 42000, profit: 42000 },
  { month: "Feb", revenue: 92000, expenses: 43800, profit: 48200 },
  { month: "Mar", revenue: 101000, expenses: 46200, profit: 54800 },
  { month: "Apr", revenue: 97000, expenses: 44800, profit: 52200 },
  { month: "May", revenue: 113000, expenses: 48100, profit: 64900 },
  { month: "Jun", revenue: 121000, expenses: 50600, profit: 70400 },
  { month: "Jul", revenue: 128420, expenses: 51200, profit: 77220 }
];

export const acquisitionSeries = [
  { channel: "Organic", value: 38 },
  { channel: "Referral", value: 26 },
  { channel: "Paid", value: 18 },
  { channel: "Partner", value: 12 },
  { channel: "Direct", value: 6 }
];

export const benchmarkSeries = [
  { name: "Mon", sessions: 840, conversion: 7.8 },
  { name: "Tue", sessions: 1030, conversion: 8.5 },
  { name: "Wed", sessions: 980, conversion: 8.2 },
  { name: "Thu", sessions: 1220, conversion: 9.1 },
  { name: "Fri", sessions: 1284, conversion: 9.8 },
  { name: "Sat", sessions: 760, conversion: 7.1 },
  { name: "Sun", sessions: 690, conversion: 6.8 }
];

export const fallbackMetrics = [
  { label: "Revenue", value: 128420, previous: 116200, kind: "REVENUE" },
  { label: "Users", value: 18420, previous: 16980, kind: "USERS" },
  { label: "Subscriptions", value: 7240, previous: 6920, kind: "SUBSCRIPTIONS" },
  { label: "Growth", value: 18.7, previous: 14.2, kind: "GROWTH" },
  { label: "Churn", value: 2.4, previous: 3.1, kind: "CHURN" },
  { label: "Conversion", value: 9.8, previous: 8.6, kind: "CONVERSION" },
  { label: "Active sessions", value: 1284, previous: 1110, kind: "ACTIVE_SESSIONS" }
];
