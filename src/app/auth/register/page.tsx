import { AuthForm } from "@/features/auth/auth-form";
import { OrbScene } from "@/components/animations/orb-scene";

export const metadata = {
  title: "Register"
};

export default function RegisterPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden px-5 py-10">
      <OrbScene />
      <div className="grid-mask absolute inset-0 -z-20 opacity-40" />
      <AuthForm mode="register" />
    </main>
  );
}
