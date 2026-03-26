import {
  Bike,
  Flame,
  TrendingDown,
  Target,
  Calendar,
  Trophy,
  Plus,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Dashboard",
  description: "Your CycleWarrior progress dashboard.",
};

const recentRides = [
  { name: "Morning Interval Burn", date: "Today", distance: "18.4 mi", calories: 520, duration: "52 min" },
  { name: "Endurance Base Ride", date: "Yesterday", distance: "32.1 mi", calories: 890, duration: "1h 38m" },
  { name: "Hill Repeats", date: "Mar 22", distance: "14.8 mi", calories: 610, duration: "47 min" },
];

const weeklyGoal = { current: 74, target: 100, label: "miles" };

export default function DashboardPage() {
  return (
    <div className="bg-earth-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display font-bold text-2xl md:text-3xl text-warrior-dark">
              Good morning, Rider 👋
            </h1>
            <p className="text-warrior-dark/50 text-sm mt-1">
              Tuesday, March 25 · Week 3 of your plan
            </p>
          </div>
          <button className="btn-primary gap-2 hidden sm:flex">
            <Plus className="w-4 h-4" />
            Log Ride
          </button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            {
              icon: Bike,
              label: "Miles This Week",
              value: "74",
              unit: "mi",
              sub: "+12 from last week",
              color: "sky",
            },
            {
              icon: Flame,
              label: "Calories Burned",
              value: "3,240",
              unit: "kcal",
              sub: "This week",
              color: "earth",
            },
            {
              icon: TrendingDown,
              label: "Weight Lost",
              value: "8.4",
              unit: "lbs",
              sub: "Total progress",
              color: "forest",
            },
            {
              icon: Target,
              label: "Current Streak",
              value: "14",
              unit: "days",
              sub: "Personal best!",
              color: "sky",
            },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="card">
                <div
                  className={`w-10 h-10 rounded-xl bg-${stat.color}-50 flex items-center justify-center mb-3`}
                >
                  <Icon className={`w-5 h-5 text-${stat.color}-500`} />
                </div>
                <p className="text-xs text-warrior-dark/40 font-medium">{stat.label}</p>
                <div className="flex items-end gap-1 mt-1">
                  <span className="font-display font-bold text-2xl text-warrior-dark">
                    {stat.value}
                  </span>
                  <span className="text-xs text-warrior-dark/40 mb-0.5">{stat.unit}</span>
                </div>
                <p className="text-xs text-warrior-dark/40 mt-1">{stat.sub}</p>
              </div>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Weekly goal progress */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-semibold text-base text-warrior-dark">
                  Weekly Goal Progress
                </h2>
                <span className="text-xs text-sky-600 font-semibold">
                  {weeklyGoal.current}/{weeklyGoal.target} {weeklyGoal.label}
                </span>
              </div>
              <div className="h-3 bg-earth-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-sky-500 rounded-full transition-all"
                  style={{ width: `${(weeklyGoal.current / weeklyGoal.target) * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-warrior-dark/40">
                <span>74% complete</span>
                <span>26 miles remaining</span>
              </div>
            </div>

            {/* Recent rides */}
            <div className="card">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display font-semibold text-base text-warrior-dark">
                  Recent Rides
                </h2>
                <Link
                  href="/dashboard/rides"
                  className="text-xs text-sky-600 font-semibold flex items-center gap-1 hover:text-sky-700"
                >
                  View all <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
              <div className="space-y-3">
                {recentRides.map((ride) => (
                  <div
                    key={ride.name}
                    className="flex items-center gap-3 p-3 rounded-xl bg-earth-50 hover:bg-earth-100 transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center text-lg flex-shrink-0">
                      🚴
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-warrior-dark truncate">{ride.name}</p>
                      <p className="text-xs text-warrior-dark/40">
                        {ride.date} · {ride.duration}
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-semibold text-warrior-dark">{ride.distance}</p>
                      <p className="text-xs text-warrior-dark/40">{ride.calories} kcal</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="btn-secondary w-full mt-4 gap-2 text-sm">
                <Plus className="w-4 h-4" />
                Log a Ride
              </button>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            {/* Today's plan */}
            <div className="card border-sky-200 bg-gradient-to-br from-white to-sky-50">
              <div className="flex items-center gap-2 mb-4">
                <Calendar className="w-4 h-4 text-sky-500" />
                <h2 className="font-display font-semibold text-sm text-warrior-dark">Today&apos;s Plan</h2>
              </div>
              <div className="p-3 rounded-xl bg-white border border-sky-100 mb-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">⚡</span>
                  <span className="text-sm font-semibold text-warrior-dark">Interval Burn</span>
                </div>
                <p className="text-xs text-warrior-dark/50 mb-3">45 min · High intensity · Est. 480 kcal</p>
                <Link href="/workouts/interval-burn" className="btn-warrior w-full text-xs py-2.5">
                  Start Workout
                </Link>
              </div>
              <div className="p-3 rounded-xl bg-earth-50 border border-earth-100">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">🥗</span>
                  <span className="text-sm font-semibold text-warrior-dark">Post-ride nutrition</span>
                </div>
                <p className="text-xs text-warrior-dark/50">Recovery meal · ~550 kcal</p>
              </div>
            </div>

            {/* Achievements */}
            <div className="card">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-4 h-4 text-earth-500" />
                <h2 className="font-display font-semibold text-sm text-warrior-dark">
                  Recent Achievements
                </h2>
              </div>
              <div className="space-y-2.5">
                {[
                  { emoji: "🔥", name: "On Fire", desc: "14-day ride streak" },
                  { emoji: "💯", name: "Century Rider", desc: "100 miles in a month" },
                  { emoji: "⚖️", name: "First 5 lbs", desc: "Lost your first 5 lbs" },
                ].map((badge) => (
                  <div key={badge.name} className="flex items-center gap-3 p-2.5 rounded-xl bg-earth-50">
                    <span className="text-xl">{badge.emoji}</span>
                    <div>
                      <p className="text-xs font-semibold text-warrior-dark">{badge.name}</p>
                      <p className="text-xs text-warrior-dark/40">{badge.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/dashboard/achievements"
                className="text-xs text-sky-600 font-semibold flex items-center gap-1 mt-3 hover:text-sky-700"
              >
                View all badges <ChevronRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Upgrade nudge (Rider only) */}
            <div className="card border-earth-200 bg-gradient-to-br from-earth-50 to-sky-50">
              <p className="text-xs font-bold text-earth-500 uppercase tracking-wider mb-2">
                Warrior Unlock
              </p>
              <p className="text-sm font-semibold text-warrior-dark mb-1">
                Get your personalized meal plan
              </p>
              <p className="text-xs text-warrior-dark/50 mb-4 leading-relaxed">
                Warrior members get nutrition plans tailored to their rides and weight goals.
              </p>
              <Link href="/pricing" className="btn-warrior w-full text-xs py-2.5 gap-1.5">
                Upgrade to Warrior
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
