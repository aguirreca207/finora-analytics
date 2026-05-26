import { DashboardShell } from "@/components/layout/dashboard-shell";

export const metadata = {
  title: "Live Demo"
};

export default function DemoPage() {
  return <DashboardShell userName="Camila" userEmail="demo@finora.dev" demo />;
}
