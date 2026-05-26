"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { SessionProvider } from "next-auth/react";
import { useState } from "react";
import { LenisProvider } from "@/components/animations/lenis-provider";
import { CustomCursor } from "@/components/animations/custom-cursor";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <SessionProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <LenisProvider>
            {children}
            <CustomCursor />
          </LenisProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </SessionProvider>
  );
}
