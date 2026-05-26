"use client";

import { motion } from "framer-motion";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardTopbar } from "@/components/dashboard/topbar";
import { DashboardView } from "@/components/dashboard/dashboard-view";

type DashboardShellProps = {
  userName: string;
  userEmail: string;
  demo?: boolean;
};

export function DashboardShell({ userName, userEmail, demo = false }: DashboardShellProps) {
  return (
    <main className="relative min-h-screen overflow-hidden p-3 md:p-5">
      <div className="grid-mask absolute inset-0 -z-20 opacity-35" />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="grid min-h-[calc(100vh-24px)] gap-4 lg:grid-cols-[280px_1fr]"
      >
        <DashboardSidebar />
        <section className="min-w-0 rounded-[24px] border border-[var(--border)] bg-background/52 p-4 shadow-[0_30px_110px_rgba(0,0,0,0.22)] backdrop-blur-2xl md:p-6">
          <DashboardTopbar demo={demo} userName={userName} userEmail={userEmail} />
          <DashboardView />
        </section>
      </motion.div>
    </main>
  );
}
