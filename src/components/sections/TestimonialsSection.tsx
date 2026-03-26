import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Marcus T.",
    location: "Austin, TX",
    avatar: "MT",
    avatarColor: "from-sky-400 to-sky-600",
    tier: "Warrior",
    quote:
      "I've lost 34 pounds in 5 months. The combination of structured rides and the nutrition plans is what made the difference. I'd tried everything before — this actually works.",
    result: "−34 lbs in 5 months",
    stars: 5,
  },
  {
    name: "Jennifer K.",
    location: "Portland, OR",
    avatar: "JK",
    avatarColor: "from-forest-400 to-forest-600",
    tier: "Warrior",
    quote:
      "I'm a complete beginner who hadn't ridden since childhood. CycleWarrior made it approachable and fun. I'm now riding 4 days a week and down 18 pounds.",
    result: "−18 lbs in 10 weeks",
    stars: 5,
  },
  {
    name: "Dave R.",
    location: "Denver, CO",
    avatar: "DR",
    avatarColor: "from-earth-400 to-earth-600",
    tier: "Rider",
    quote:
      "Even on the free Rider plan there's more useful content than apps I've paid $30/month for. The cycling-specific diet advice is gold.",
    result: "−12 lbs in 8 weeks",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Real results
          </p>
          <h2 className="section-title">Riders Who Became Warriors</h2>
          <p className="section-subtitle mx-auto text-center mt-4">
            No stock photos. No paid testimonials. Just real people who rode their way to a better body.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="card flex flex-col gap-4">
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-warrior-dark/70 leading-relaxed flex-1 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Result badge */}
              <div className="inline-flex self-start items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest-50 border border-forest-100">
                <span className="text-sm">🏅</span>
                <span className="text-xs font-bold text-forest-700">{t.result}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-3 border-t border-earth-100">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-warrior-dark">{t.name}</p>
                  <p className="text-xs text-warrior-dark/40">{t.location}</p>
                </div>
                <div className="ml-auto">
                  {t.tier === "Warrior" ? (
                    <span className="badge-warrior">{t.tier}</span>
                  ) : (
                    <span className="badge-rider">{t.tier}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
