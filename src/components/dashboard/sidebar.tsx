"use client";

import { BarChart3, Blocks, CreditCard, Home, Landmark, LineChart, Settings2, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", icon: Home, active: true },
  { label: "Revenue", icon: BarChart3 },
  { label: "Forecasts", icon: LineChart },
  { label: "Payments", icon: CreditCard },
  { label: "Products", icon: Blocks },
  { label: "Security", icon: ShieldCheck },
  { label: "Settings", icon: Settings2 }
];

export function DashboardSidebar() {
  return (
    <aside className="glass hidden rounded-[24px] p-4 lg:flex lg:flex-col">
      <div className="flex items-center gap-3 px-2 py-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[linear-gradient(135deg,#176A74,#43B8BA,#EB6E25)] text-lg font-bold text-white shadow-[0_18px_55px_rgba(67,184,186,0.28)]">
          F
        </span>
        <div>
          <p className="font-semibold">Finora Analytics</p>
          <p className="text-xs text-muted">Finance intelligence</p>
        </div>
      </div>

      <nav className="mt-8 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              "group flex h-12 w-full items-center gap-3 rounded-2xl px-4 text-sm font-medium text-muted transition",
              item.active
                ? "bg-foreground text-background shadow-[0_16px_40px_rgba(0,0,0,0.18)]"
                : "hover:bg-foreground/8 hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto overflow-hidden rounded-[22px] border border-[var(--border)] bg-background/48 p-4">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-secondary/15 text-secondary">
            <Landmark className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold">$2.8M</p>
            <p className="text-xs text-muted">Tracked volume</p>
          </div>
        </div>
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-foreground/8">
          <div className="h-full w-[74%] rounded-full bg-[linear-gradient(90deg,#43B8BA,#EB6E25)]" />
        </div>
      </div>
    </aside>
  );
}
