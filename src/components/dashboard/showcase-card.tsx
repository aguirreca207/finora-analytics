"use client";

import { ArrowUpRight, CheckCircle2, Database, Layers3, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const bullets = [
  { label: "Auth.js protected routes", icon: ShieldCheck },
  { label: "Prisma + PostgreSQL schema", icon: Database },
  { label: "Animated Recharts analytics", icon: Layers3 }
];

export function ShowcaseCard() {
  return (
    <motion.article
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 180, damping: 18 }}
      className="relative min-h-[430px] overflow-hidden rounded-[24px] border border-blue-300/15 bg-[radial-gradient(circle_at_20%_0%,rgba(67,184,186,.34),transparent_34%),linear-gradient(135deg,#06111f,#0b1730_46%,#152452)] p-5 text-white shadow-[0_34px_120px_rgba(36,95,176,.28)]"
    >
      <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,.12),transparent)] opacity-40" />
      <div className="absolute right-5 top-5 h-24 w-24 rounded-full bg-secondary/20 blur-2xl" />
      <div className="relative z-10 flex h-full flex-col">
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            <Badge className="border-white/15 bg-white/10 text-white">Portfolio Project</Badge>
            <Badge className="border-white/15 bg-white/10 text-white">Full Stack</Badge>
          </div>
          <Button size="icon" className="bg-white text-[#071124] hover:scale-105" aria-label="Open Finora case study">
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12">
          <p className="text-sm text-white/62">Featured build</p>
          <h2 className="mt-3 max-w-lg text-4xl font-semibold leading-[1.02] md:text-5xl">Finora Analytics</h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/72">
            A premium SaaS finance dashboard designed as Camila Andrea Aguirre&apos;s flagship full stack portfolio piece.
          </p>
        </div>

        <div className="mt-8 space-y-3">
          {bullets.map((item) => (
            <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.07] p-3 backdrop-blur-xl">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                <item.icon className="h-4 w-4" />
              </span>
              <span className="text-sm font-medium text-white/86">{item.label}</span>
              <CheckCircle2 className="ml-auto h-4 w-4 text-secondary" />
            </div>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-8">
          {["Next.js 15", "TypeScript", "Prisma", "PostgreSQL", "Recharts"].map((item) => (
            <span key={item} className="rounded-full border border-white/12 px-3 py-1 text-xs text-white/72">
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
