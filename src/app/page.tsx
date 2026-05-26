import Link from "next/link";
import { ArrowUpRight, BarChart3, LockKeyhole, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { OrbScene } from "@/components/animations/orb-scene";
import { Reveal } from "@/components/animations/reveal";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden px-5 py-6">
      <OrbScene />
      <div className="grid-mask absolute inset-0 -z-20 opacity-45" />
      <nav className="glass mx-auto flex h-16 w-full max-w-6xl items-center justify-between rounded-full px-4">
        <Link href="/" className="flex items-center gap-3 font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-foreground text-background">
            F
          </span>
          Finora Analytics
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild variant="premium">
            <Link href="/auth/login">Launch app</Link>
          </Button>
        </div>
      </nav>

      <section className="mx-auto grid min-h-[calc(100vh-88px)] max-w-6xl items-center gap-12 py-16 lg:grid-cols-[1.02fr_.98fr]">
        <Reveal>
          <Badge>
            <Sparkles className="mr-2 h-3.5 w-3.5" />
            Full stack finance intelligence
          </Badge>
          <h1 className="mt-6 text-balance text-5xl font-semibold leading-[0.98] md:text-7xl">
            Financial analytics that feel like a premium command center.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            Finora is a full stack SaaS dashboard with authentication, PostgreSQL, Prisma,
            animated KPIs, premium charts and portfolio-ready product polish.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" variant="premium">
              <Link href="/auth/register">
                Create account
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/demo">
                Preview dashboard
                <LockKeyhole className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <Card className="relative overflow-hidden p-4">
            <div className="absolute inset-x-8 top-0 h-px bg-[linear-gradient(90deg,transparent,#43B8BA,#EB6E25,transparent)]" />
            <div className="rounded-[16px] border border-[var(--border)] bg-background/50 p-5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted">Revenue pulse</p>
                  <p className="mt-1 text-4xl font-semibold">$128.4k</p>
                </div>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-secondary/15 text-secondary">
                  <BarChart3 className="h-5 w-5" />
                </span>
              </div>
              <div className="mt-8 grid h-56 grid-cols-7 items-end gap-3">
                {[42, 58, 64, 51, 77, 84, 96].map((height, index) => (
                  <div key={index} className="rounded-full bg-foreground/8 p-1">
                    <div
                      className="rounded-full bg-[linear-gradient(180deg,#43B8BA,#176A74)]"
                      style={{ height: `${height * 1.8}px` }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {["Auth.js", "PostgreSQL", "Recharts"].map((item) => (
                  <div key={item} className="rounded-2xl border border-[var(--border)] p-4">
                    <p className="text-xs text-muted">Powered by</p>
                    <p className="mt-1 font-semibold">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </Reveal>
      </section>
    </main>
  );
}
