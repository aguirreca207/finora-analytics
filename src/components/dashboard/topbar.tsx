"use client";

import { signOut } from "next-auth/react";
import Link from "next/link";
import { Bell, Command, LogOut, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useDashboardStore } from "@/store/dashboard-store";

type DashboardTopbarProps = {
  userName: string;
  userEmail: string;
  demo?: boolean;
};

export function DashboardTopbar({ userName, userEmail, demo = false }: DashboardTopbarProps) {
  const query = useDashboardStore((state) => state.query);
  const setQuery = useDashboardStore((state) => state.setQuery);

  return (
    <header className="flex flex-col gap-4 border-b border-[var(--border)] pb-5 xl:flex-row xl:items-center xl:justify-between">
      <div>
        <p className="text-sm text-muted">Portfolio SaaS dashboard</p>
        <h1 className="mt-1 text-2xl font-semibold md:text-3xl">Good afternoon, {userName.split(" ")[0]}</h1>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-80">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-11 rounded-full pl-11 pr-12"
            placeholder="Search transactions"
          />
          <Command className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        </div>
        <ThemeToggle />
        <Button size="icon" variant="outline" aria-label="Notifications">
          <Bell className="h-4 w-4" />
        </Button>
        {demo ? (
          <Button asChild variant="premium">
            <Link href="/auth/register">Create account</Link>
          </Button>
        ) : (
          <Button size="icon" variant="outline" aria-label={`Sign out ${userEmail}`} onClick={() => signOut()}>
            <LogOut className="h-4 w-4" />
          </Button>
        )}
      </div>
    </header>
  );
}
