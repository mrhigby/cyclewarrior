import Link from "next/link";
import { Check, ArrowRight, Zap } from "lucide-react";

const riderFeatures = [
  "Access to beginner articles & guides",
  "Basic ride logging",
  "Community forum access",
  "Weekly fitness tips newsletter",
  "1 beginner workout plan",
];

const warriorFeatures = [
  "Everything in Rider, plus:",
  "All premium articles & guides",
  "Full workout plan library",
  "Personalized meal plans",
  "Advanced analytics & tracking",
  "Ad-free experience",
  "Exclusive Warrior community",
  "Monthly live Q&A sessions",
];

export default function PricingPreviewSection() {
  return (
    <section className="py-16 md:py-24 bg-hero-gradient">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Simple pricing
          </p>
          <h2 className="section-title">Start Free. Upgrade When Ready.</h2>
          <p className="section-subtitle mx-auto text-center mt-4">
            No tricks. No hidden fees. Join as a Rider for free and upgrade to Warrior when you&apos;re ready to go all in.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 items-start">
          {/* Rider — Free */}
          <div className="card border-earth-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-display font-bold text-2xl text-warrior-dark">Rider</h3>
              <span className="badge-rider">Free forever</span>
            </div>
            <div className="flex items-end gap-1 mb-1">
              <span className="font-display font-bold text-4xl text-warrior-dark">$0</span>
              <span className="text-warrior-dark/40 mb-1.5">/month</span>
            </div>
            <p className="text-sm text-warrior-dark/55 mb-6">
              Perfect for getting started. No credit card required.
            </p>

            <ul className="space-y-3 mb-8">
              {riderFeatures.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-warrior-dark/70">
                  <Check className="w-4 h-4 text-forest-500 mt-0.5 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <Link href="/auth/signup" className="btn-secondary w-full">
              Create Free Account
            </Link>
          </div>

          {/* Warrior — Paid */}
          <div className="relative card border-sky-200 bg-gradient-to-br from-white to-sky-50 shadow-lg shadow-sky-100/50">
            {/* Popular badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <div className="flex items-center gap-1.5 bg-gradient-to-r from-sky-500 to-sky-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                <Zap className="w-3.5 h-3.5 fill-white" />
                Most Popular
              </div>
            </div>

            <div className="flex items-center justify-between mb-2 mt-3">
              <h3 className="font-display font-bold text-2xl text-warrior-dark">Warrior</h3>
              <span className="badge-warrior">Best value</span>
            </div>
            <div className="flex items-end gap-1 mb-1">
              <span className="font-display font-bold text-4xl text-warrior-dark">$7.99</span>
              <span className="text-warrior-dark/40 mb-1.5">/month</span>
            </div>
            <p className="text-sm text-sky-600 font-medium mb-6">
              Or $74.99/year — save 22% 🎉
            </p>

            <ul className="space-y-3 mb-8">
              {warriorFeatures.map((f) => (
                <li
                  key={f}
                  className={`flex items-start gap-2.5 text-sm ${
                    f.startsWith("Everything") ? "text-warrior-dark/40 font-medium" : "text-warrior-dark/70"
                  }`}
                >
                  <Check className="w-4 h-4 text-sky-500 mt-0.5 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <Link href="/auth/signup?plan=warrior" className="btn-warrior w-full gap-2">
              Become a Warrior
              <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="text-center text-xs text-warrior-dark/40 mt-3">
              7-day free trial · Cancel anytime
            </p>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link
            href="/pricing"
            className="text-sm text-warrior-dark/50 hover:text-warrior-dark transition-colors flex items-center gap-1 justify-center"
          >
            View full comparison
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
