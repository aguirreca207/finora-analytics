import type { Metadata, Viewport } from "next";
import "@/app/globals.css";
import { Providers } from "@/components/layout/providers";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "https://finora-analytics.vercel.app"),
  title: {
    default: "Finora Analytics | Premium Financial Dashboard",
    template: "%s | Finora Analytics"
  },
  description:
    "A full stack premium financial analytics dashboard built with Next.js, Prisma, PostgreSQL, Auth.js and Recharts.",
  keywords: [
    "Finora Analytics",
    "Financial dashboard",
    "Next.js SaaS",
    "Full Stack Dashboard",
    "Prisma PostgreSQL",
    "Analytics UI"
  ],
  openGraph: {
    type: "website",
    title: "Finora Analytics",
    description: "Premium full stack financial analytics dashboard.",
    images: ["/og.svg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#070B14",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <div className="noise" />
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
