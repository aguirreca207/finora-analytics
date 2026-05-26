"use client";

import { FormEvent, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { motion } from "framer-motion";
import { ArrowRight, Loader2, LockKeyhole, Mail, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type AuthFormProps = {
  mode: "login" | "register";
};

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const isRegister = mode === "register";
  const callbackUrl = searchParams.get("callbackUrl") ?? "/dashboard";

  const copy = useMemo(
    () =>
      isRegister
        ? {
            badge: "Create Finora workspace",
            title: "Build your finance command center.",
            subtitle: "Create an account and enter the premium dashboard experience.",
            submit: "Create account",
            link: "Already have an account?",
            href: "/auth/login",
            hrefText: "Sign in"
          }
        : {
            badge: "Welcome back",
            title: "Enter Finora Analytics.",
            subtitle: "Use your workspace credentials to access dashboards and insights.",
            submit: "Sign in",
            link: "Need an account?",
            href: "/auth/register",
            hrefText: "Create one"
          },
    [isRegister]
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email"));
    const password = String(formData.get("password"));
    const name = String(formData.get("name") ?? "");

    setLoading(true);

    try {
      if (isRegister) {
        const response = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password })
        });

        if (!response.ok) {
          const payload = (await response.json()) as { message?: string };
          throw new Error(payload.message ?? "Unable to create account");
        }
      }

      const result = await signIn("credentials", {
        email,
        password,
        redirect: false
      });

      if (result?.error) {
        throw new Error("Email or password is not valid");
      }

      toast.success(isRegister ? "Account created" : "Signed in", {
        description: "Opening your Finora dashboard."
      });
      router.push(callbackUrl);
      router.refresh();
    } catch (error) {
      toast.error("Authentication failed", {
        description: error instanceof Error ? error.message : "Please try again."
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="relative w-full max-w-md overflow-hidden p-5">
      <div className="absolute inset-x-10 top-0 h-px bg-[linear-gradient(90deg,transparent,#43B8BA,#EB6E25,transparent)]" />
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="rounded-[16px] border border-[var(--border)] bg-background/45 p-6"
      >
        <Badge>
          <LockKeyhole className="mr-2 h-3.5 w-3.5" />
          {copy.badge}
        </Badge>
        <h1 className="mt-6 text-3xl font-semibold leading-tight">{copy.title}</h1>
        <p className="mt-3 text-sm leading-6 text-muted">{copy.subtitle}</p>

        <form className="mt-8 space-y-4" onSubmit={onSubmit}>
          {isRegister ? (
            <label className="block space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Name</span>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                <Input name="name" required minLength={2} className="pl-11" placeholder="Camila Aguirre" />
              </div>
            </label>
          ) : null}

          <label className="block space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Email</span>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <Input name="email" type="email" required className="pl-11" placeholder="camila@finora.dev" />
            </div>
          </label>

          <label className="block space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Password</span>
            <Input name="password" type="password" required minLength={8} placeholder="Minimum 8 characters" />
          </label>

          <Button className="w-full" disabled={loading} variant="premium">
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            {copy.submit}
            {!loading ? <ArrowRight className="h-4 w-4" /> : null}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          {copy.link}{" "}
          <Link className="font-semibold text-secondary" href={copy.href}>
            {copy.hrefText}
          </Link>
        </p>
      </motion.div>
    </Card>
  );
}
