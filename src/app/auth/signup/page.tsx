import Link from "next/link";
import { Bike } from "lucide-react";
import AuthForm from "@/components/ui/AuthForm";

export const metadata = {
  title: "Join CycleWarrior",
  description: "Create your free CycleWarrior account and start riding toward your goals.",
};

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-hero-gradient flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center shadow-md">
              <Bike className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-2xl text-warrior-dark">
              Cycle<span className="text-sky-500">Warrior</span>
            </span>
          </Link>
          <h1 className="font-display font-bold text-2xl text-warrior-dark">Become a Rider</h1>
          <p className="text-warrior-dark/55 mt-2 text-sm">
            Free forever · No credit card required
          </p>
        </div>

        <div className="card shadow-md border-earth-200">
          <AuthForm mode="signup" />
        </div>

        <p className="text-center text-sm text-warrior-dark/50 mt-6">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-semibold text-sky-600 hover:text-sky-700">
            Sign in
          </Link>
        </p>

        <p className="text-center text-xs text-warrior-dark/35 mt-4 px-4">
          By signing up you agree to our{" "}
          <Link href="/terms" className="underline hover:text-warrior-dark">Terms</Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline hover:text-warrior-dark">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}
