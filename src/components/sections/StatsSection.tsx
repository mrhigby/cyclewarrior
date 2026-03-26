const stats = [
  { value: "12,400+", label: "Active Riders", icon: "🚴" },
  { value: "2.1M", label: "Miles Logged", icon: "🗺️" },
  { value: "48,000", label: "lbs Lost", icon: "⚖️" },
  { value: "4.9★", label: "Average Rating", icon: "⭐" },
];

export default function StatsSection() {
  return (
    <section className="bg-white border-y border-earth-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl mb-1">{stat.icon}</div>
              <div className="font-display font-bold text-2xl md:text-3xl text-warrior-dark">
                {stat.value}
              </div>
              <div className="text-sm text-warrior-dark/50 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
