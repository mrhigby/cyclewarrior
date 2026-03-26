import Link from "next/link";
import { ArrowRight, Play, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-hero-gradient">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-sky-200/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-earth-200/40 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-forest-50/50 blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="text-center lg:text-left">
            {/* Social proof badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-earth-200 shadow-sm mb-6">
              <div className="flex -space-x-1">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full border-2 border-white bg-gradient-to-br from-sky-300 to-earth-300"
                  />
                ))}
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-xs font-semibold text-warrior-dark">4.9</span>
              </div>
              <span className="text-xs text-warrior-dark/60">
                Joined by <strong className="text-warrior-dark">12,400+</strong> riders
              </span>
            </div>

            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-warrior-dark leading-tight text-balance">
              Ride Your Way to{" "}
              <span className="relative">
                <span className="text-sky-500">Your Best You!</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 8 Q75 2 150 8 Q225 14 300 8"
                    stroke="#90CAF9"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 text-lg text-warrior-dark/65 leading-relaxed max-w-lg mx-auto lg:mx-0">
              CycleWarrior combines cycling workouts with smart nutrition to help you lose weight,
              build endurance, and transform your life — one ride at a time.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link href="/auth/signup" className="btn-warrior text-base px-8 py-4 gap-2">
                Start for Free
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button className="btn-secondary text-base px-6 py-4 gap-2">
                <div className="w-7 h-7 rounded-full bg-sky-100 flex items-center justify-center">
                  <Play className="w-3 h-3 text-sky-600 fill-sky-600 ml-0.5" />
                </div>
                See how it works
              </button>
            </div>

            {/* Trust signals */}
            <div className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-warrior-dark/50">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-500" />
                No credit card required
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-500" />
                Free forever plan
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-forest-500" />
                Cancel anytime
              </span>
            </div>
          </div>

          {/* Right: Hero visual */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md lg:max-w-none">
              {/* Main card */}
              <div className="bg-white rounded-3xl shadow-2xl shadow-sky-100/50 p-6 border border-earth-100">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs text-warrior-dark/40 uppercase tracking-wider font-medium">
                      Weekly Progress
                    </p>
                    <p className="font-display font-bold text-2xl text-warrior-dark mt-0.5">
                      Sarah's Journey
                    </p>
                  </div>
                  <div className="badge-warrior">Warrior</div>
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: "Miles Ridden", value: "142", unit: "mi", color: "sky" },
                    { label: "Calories Burned", value: "8,240", unit: "kcal", color: "earth" },
                    { label: "Weight Lost", value: "3.2", unit: "lbs", color: "forest" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className={`rounded-2xl p-3 text-center bg-${stat.color}-50`}
                    >
                      <p className={`font-display font-bold text-xl text-${stat.color}-600`}>
                        {stat.value}
                      </p>
                      <p className="text-xs text-warrior-dark/40 mt-0.5">{stat.unit}</p>
                      <p className="text-xs text-warrior-dark/50 mt-1 leading-tight">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Progress bar */}
                <div className="space-y-3">
                  <div className="flex justify-between text-xs text-warrior-dark/50">
                    <span>Weekly Goal</span>
                    <span className="font-semibold text-sky-600">74% complete</span>
                  </div>
                  <div className="h-2.5 bg-earth-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-sky-400 to-sky-500 rounded-full"
                      style={{ width: "74%" }}
                    />
                  </div>
                  <p className="text-xs text-warrior-dark/40">26 miles to reach your weekly target</p>
                </div>

                {/* Next ride */}
                <div className="mt-4 p-3 rounded-2xl bg-earth-50 border border-earth-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-lg flex-shrink-0">
                    🚴
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-warrior-dark truncate">
                      Interval Burn — 45 min
                    </p>
                    <p className="text-xs text-warrior-dark/40">Tomorrow · Est. 520 kcal</p>
                  </div>
                  <div className="text-xs font-semibold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-lg">
                    Start
                  </div>
                </div>
              </div>

              {/* Floating achievement badge */}
              <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg border border-earth-100 px-4 py-2.5 flex items-center gap-2">
                <span className="text-xl">🏆</span>
                <div>
                  <p className="text-xs font-bold text-warrior-dark">Century Rider!</p>
                  <p className="text-xs text-warrior-dark/40">100 miles this month</p>
                </div>
              </div>

              {/* Floating streak badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg border border-earth-100 px-4 py-2.5 flex items-center gap-2">
                <span className="text-xl">🔥</span>
                <div>
                  <p className="text-xs font-bold text-warrior-dark">14-Day Streak!</p>
                  <p className="text-xs text-warrior-dark/40">Keep it up</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
