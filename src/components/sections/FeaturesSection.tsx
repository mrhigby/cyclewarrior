import { Bike, Salad, BarChart2, Users, Trophy, MapPin } from "lucide-react";

const features = [
  {
    icon: Bike,
    color: "sky",
    title: "Structured Ride Plans",
    description:
      "Follow expert-designed cycling programs for beginners to advanced — timed intervals, endurance builds, and fat-burning sessions.",
  },
  {
    icon: Salad,
    color: "forest",
    title: "Cyclist Nutrition",
    description:
      "Meal plans and recipes calibrated to fuel your rides and maximize weight loss. No fad diets — just real food that works.",
  },
  {
    icon: BarChart2,
    color: "earth",
    title: "Progress Tracking",
    description:
      "Log rides, track calories, monitor weight trends, and visualize your transformation with clean, motivating dashboards.",
  },
  {
    icon: Users,
    color: "sky",
    title: "Rider Community",
    description:
      "Connect with thousands of like-minded cyclists. Share routes, celebrate milestones, and stay accountable together.",
  },
  {
    icon: Trophy,
    color: "earth",
    title: "Challenges & Badges",
    description:
      "Monthly distance challenges, weight-loss milestones, and streaks to keep you motivated and coming back for more.",
  },
  {
    icon: MapPin,
    color: "forest",
    title: "Route Discovery",
    description:
      "Find and save cycling routes for every fitness level. From flat beginners' paths to hilly fat-burners.",
  },
];

const colorMap: Record<string, string> = {
  sky: "bg-sky-50 text-sky-600",
  earth: "bg-earth-100 text-earth-600",
  forest: "bg-forest-50 text-forest-700",
};

export default function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-earth-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Everything you need
          </p>
          <h2 className="section-title">Built for Cyclists Who Want Results</h2>
          <p className="section-subtitle mx-auto text-center mt-4">
            CycleWarrior combines training science, nutrition, and community in one place — so
            nothing stands between you and your goals.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="card hover:shadow-md hover:-translate-y-1 transition-all duration-200 group"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${colorMap[feature.color]}`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-semibold text-lg text-warrior-dark mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-warrior-dark/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
