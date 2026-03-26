import Link from "next/link";
import { Bike } from "lucide-react";
import AuthForm from "@/components/ui/AuthForm";

export const metadata = {
  title: "Sign In",
  description: "Sign in to your CycleWarrior account.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-hero-gradient flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group mb-5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center shadow-md">
              <Bike className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-2xl text-warrior-dark">
              Cycle<span className="text-sky-500">Warrior</span>
            </span>
          </Link>
          <h1 className="font-display font-bold text-2xl text-warrior-dark">Welcome back, Rider</h1>
          <p className="text-warrior-dark/55 mt-2 text-sm">Sign in to continue your journey</p>
        </div>

        <div className="card shadow-md border-earth-200">
          <AuthForm mode="login" />
        </div>

        <p className="text-center text-sm text-warrior-dark/50 mt-6">
          Don&apos;t have an account?{" "}
          <Link href="/auth/signup" className="font-semibold text-sky-600 hover:text-sky-700">
            Join free
          </Link>
        </p>
      </div>
    </div>
  );
}
