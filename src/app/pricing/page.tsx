import Link from "next/link";
import { Check, X, ArrowRight, Zap, HelpCircle } from "lucide-react";

export const metadata = {
  title: "Pricing",
  description: "Start free as a Rider or unlock everything with Warrior. Simple, honest pricing.",
};

const comparisonFeatures = [
  {
    category: "Content & Learning",
    features: [
      { name: "Beginner cycling articles", rider: true, warrior: true },
      { name: "Premium training guides & deep-dives", rider: false, warrior: true },
      { name: "Expert nutrition articles", rider: "Preview only", warrior: true },
      { name: "Video workout library", rider: false, warrior: true },
      { name: "Weekly tips newsletter", rider: true, warrior: true },
    ],
  },
  {
    category: "Workout Plans",
    features: [
      { name: "1 beginner ride plan", rider: true, warrior: true },
      { name: "Full workout plan library (50+ plans)", rider: false, warrior: true },
      { name: "Personalized plan builder", rider: false, warrior: true },
      { name: "Interval & HIIT programs", rider: false, warrior: true },
    ],
  },
  {
    category: "Nutrition",
    features: [
      { name: "Basic nutrition tips", rider: true, warrior: true },
      { name: "Personalized meal plans", rider: false, warrior: true },
      { name: "Cycling-specific recipes", rider: false, warrior: true },
      { name: "Calorie & macro tracker", rider: false, warrior: true },
    ],
  },
  {
    category: "Tracking & Analytics",
    features: [
      { name: "Ride logging", rider: true, warrior: true },
      { name: "Weight tracking", rider: true, warrior: true },
      { name: "Advanced analytics & charts", rider: false, warrior: true },
      { name: "Progress reports", rider: false, warrior: true },
    ],
  },
  {
    category: "Community",
    features: [
      { name: "Community forum access", rider: true, warrior: true },
      { name: "Challenges & badges", rider: true, warrior: true },
      { name: "Exclusive Warrior community", rider: false, warrior: true },
      { name: "Monthly live Q&A sessions", rider: false, warrior: true },
    ],
  },
  {
    category: "Experience",
    features: [
      { name: "Ad-free experience", rider: false, warrior: true },
      { name: "Priority support", rider: false, warrior: true },
      { name: "Early access to new features", rider: false, warrior: true },
    ],
  },
];

function FeatureValue({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="w-5 h-5 text-forest-500 mx-auto" />;
  if (value === false) return <X className="w-5 h-5 text-warrior-dark/20 mx-auto" />;
  return <span className="text-xs text-earth-500 font-medium">{value}</span>;
}

export default function PricingPage() {
  return (
    <div className="bg-earth-50">
      {/* Header */}
      <section className="bg-hero-gradient py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Simple pricing
          </p>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-warrior-dark mb-4">
            Start Free. Ride Farther.
          </h1>
          <p className="text-warrior-dark/60 text-lg max-w-xl mx-auto">
            Every rider starts free. Upgrade to Warrior when you&apos;re ready to unlock your full
            potential.
          </p>

          {/* Billing toggle hint */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-forest-50 border border-forest-100 rounded-full text-sm text-forest-700 font-medium">
            <span>💡</span>
            Annual billing saves you $20.89/year
          </div>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 pb-8">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Rider */}
          <div className="card border-earth-200 bg-white">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-2xl text-warrior-dark">Rider</h2>
              <span className="badge-rider">Free forever</span>
            </div>
            <div className="flex items-end gap-1 mb-1">
              <span className="font-display font-bold text-5xl text-warrior-dark">$0</span>
              <span className="text-warrior-dark/40 mb-2">/month</span>
            </div>
            <p className="text-sm text-warrior-dark/55 mb-6">
              Great for exploring cycling for weight loss. No card needed.
            </p>
            <Link href="/auth/signup" className="btn-secondary w-full mb-4">
              Get Started Free
            </Link>
            <p className="text-xs text-center text-warrior-dark/35">No credit card · No expiry</p>
          </div>

          {/* Warrior */}
          <div className="relative card border-sky-200 bg-gradient-to-br from-white to-sky-50 shadow-lg shadow-sky-100/50">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <div className="flex items-center gap-1.5 bg-gradient-to-r from-sky-500 to-sky-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md">
                <Zap className="w-3.5 h-3.5 fill-white" />
                Most Popular
              </div>
            </div>

            <div className="mt-3">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display font-bold text-2xl text-warrior-dark">Warrior</h2>
                <span className="badge-warrior">Best value</span>
              </div>

              {/* Toggle between monthly/annual */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center justify-between p-3 rounded-xl border-2 border-sky-500 bg-sky-50">
                  <div>
                    <p className="text-sm font-bold text-warrior-dark">Monthly</p>
                    <p className="text-xs text-warrior-dark/40">Billed monthly</p>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-bold text-2xl text-warrior-dark">$7.99</span>
                    <span className="text-xs text-warrior-dark/40">/mo</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl border border-earth-200 bg-earth-50/50 cursor-pointer hover:border-sky-300 transition-colors">
                  <div>
                    <p className="text-sm font-bold text-warrior-dark">Annual</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs font-semibold text-forest-600 bg-forest-50 px-2 py-0.5 rounded-full">
                        Save 22%
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-display font-bold text-2xl text-warrior-dark">$74.99</span>
                    <span className="text-xs text-warrior-dark/40">/yr</span>
                    <p className="text-xs text-warrior-dark/40">= $6.25/mo</p>
                  </div>
                </div>
              </div>

              <Link
                href="/auth/signup?plan=warrior"
                className="btn-warrior w-full gap-2 mb-3"
              >
                Start 7-Day Free Trial
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-xs text-center text-warrior-dark/40">
                Cancel anytime during trial · No charge until day 8
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature comparison table */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="font-display font-bold text-2xl text-warrior-dark text-center mb-8">
          Full Feature Comparison
        </h2>

        <div className="card overflow-hidden p-0">
          {/* Table header */}
          <div className="grid grid-cols-3 gap-0 border-b border-earth-100">
            <div className="p-4 md:p-5" />
            <div className="p-4 md:p-5 text-center border-l border-earth-100">
              <span className="font-display font-bold text-sm text-warrior-dark">Rider</span>
              <p className="text-xs text-warrior-dark/40 mt-0.5">Free</p>
            </div>
            <div className="p-4 md:p-5 text-center border-l border-earth-100 bg-sky-50/50">
              <span className="font-display font-bold text-sm text-sky-600">Warrior</span>
              <p className="text-xs text-sky-400 mt-0.5">$7.99/mo</p>
            </div>
          </div>

          {comparisonFeatures.map((group, gi) => (
            <div key={group.category}>
              {/* Category header */}
              <div className="px-4 md:px-5 py-3 bg-earth-50/80 border-b border-earth-100">
                <span className="text-xs font-bold text-warrior-dark/50 uppercase tracking-wider">
                  {group.category}
                </span>
              </div>
              {group.features.map((feature, fi) => (
                <div
                  key={feature.name}
                  className={`grid grid-cols-3 gap-0 border-b border-earth-50 ${
                    fi === group.features.length - 1 && gi === comparisonFeatures.length - 1
                      ? "border-b-0"
                      : ""
                  }`}
                >
                  <div className="p-3 md:p-4 flex items-center gap-1.5">
                    <span className="text-sm text-warrior-dark/70">{feature.name}</span>
                  </div>
                  <div className="p-3 md:p-4 border-l border-earth-100 flex items-center justify-center">
                    <FeatureValue value={feature.rider} />
                  </div>
                  <div className="p-3 md:p-4 border-l border-earth-100 flex items-center justify-center bg-sky-50/30">
                    <FeatureValue value={feature.warrior} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
        <h2 className="font-display font-bold text-2xl text-warrior-dark text-center mb-8">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {[
            {
              q: "Can I cancel anytime?",
              a: "Yes, absolutely. Cancel with one click from your account settings. No penalties, no calls, no hassle.",
            },
            {
              q: "What happens after my 7-day trial?",
              a: "If you don't cancel, your Warrior subscription begins and your card is charged. We'll email you a reminder 24 hours before.",
            },
            {
              q: "Is the free Rider plan really free forever?",
              a: "Yes. Rider is completely free with no time limit. You'll see some ads, which help us keep the lights on.",
            },
            {
              q: "Can I switch between monthly and annual?",
              a: "Yes. You can switch at any time from your billing settings. Annual savings are applied on the next billing cycle.",
            },
            {
              q: "Do you offer refunds?",
              a: "We offer a full refund within 14 days of your first charge, no questions asked. Email us at support@cyclewarrior.io.",
            },
          ].map((faq) => (
            <details
              key={faq.q}
              className="card border-earth-200 group open:shadow-sm"
            >
              <summary className="flex items-center justify-between cursor-pointer list-none text-sm font-semibold text-warrior-dark">
                {faq.q}
                <HelpCircle className="w-4 h-4 text-warrior-dark/30 group-open:text-sky-500 flex-shrink-0 ml-3 transition-colors" />
              </summary>
              <p className="mt-3 text-sm text-warrior-dark/60 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
