import Link from "next/link";
import { Clock, Lock, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Articles",
  description: "Expert cycling, fitness, and nutrition articles to fuel your weight-loss journey.",
};

const categories = ["All", "Weight Loss", "Training", "Nutrition", "Gear", "Beginner", "Advanced"];

const articles = [
  {
    slug: "cycling-for-weight-loss-beginners",
    category: "Weight Loss",
    categoryColor: "sky",
    title: "How to Lose 20 Pounds Through Cycling (A Complete Beginner's Guide)",
    excerpt: "Everything you need to know about using cycling as your primary weight-loss tool — frequency, intensity, and the nutrition habits that make it stick.",
    readTime: "8 min",
    free: true,
    emoji: "🚴",
    date: "Mar 20, 2026",
  },
  {
    slug: "best-foods-before-cycling",
    category: "Nutrition",
    categoryColor: "forest",
    title: "What to Eat Before, During, and After a Ride to Burn More Fat",
    excerpt: "Fuel your rides with precision. Learn exactly what to eat at each stage to maximize fat oxidation without bonking on the road.",
    readTime: "6 min",
    free: false,
    emoji: "🥗",
    date: "Mar 18, 2026",
  },
  {
    slug: "interval-training-fat-loss",
    category: "Training",
    categoryColor: "earth",
    title: "High-Intensity Intervals on a Bike: The Fastest Path to a Leaner Body",
    excerpt: "HIIT cycling burns 30% more calories than steady-state rides. Here's a science-backed 8-week program you can start today.",
    readTime: "10 min",
    free: false,
    emoji: "⚡",
    date: "Mar 15, 2026",
  },
  {
    slug: "cycling-cadence-explained",
    category: "Beginner",
    categoryColor: "sky",
    title: "Cadence 101: Why RPM Matters More Than Speed for Weight Loss",
    excerpt: "Most beginners focus on going fast. Experienced cyclists focus on spinning efficiently. Here's the difference and why it matters for burning fat.",
    readTime: "5 min",
    free: true,
    emoji: "⚙️",
    date: "Mar 12, 2026",
  },
  {
    slug: "cycling-meal-plan-week",
    category: "Nutrition",
    categoryColor: "forest",
    title: "A Full Week of Meals for Cyclists Trying to Lose Weight",
    excerpt: "A complete 7-day eating plan designed for cyclists. High protein, cycling-friendly carbs, and delicious recipes that won't derail your goals.",
    readTime: "12 min",
    free: false,
    emoji: "📋",
    date: "Mar 10, 2026",
  },
  {
    slug: "best-budget-bike-for-fitness",
    category: "Gear",
    categoryColor: "earth",
    title: "The 7 Best Bikes Under $500 for Fitness and Weight Loss",
    excerpt: "You don't need to spend $2,000 to get fit on a bike. Our picks for the best budget-friendly options that will actually last.",
    readTime: "7 min",
    free: true,
    emoji: "🛒",
    date: "Mar 7, 2026",
  },
];

const categoryColors: Record<string, string> = {
  sky: "bg-sky-50 text-sky-600",
  forest: "bg-forest-50 text-forest-700",
  earth: "bg-earth-100 text-earth-600",
};

export default function ArticlesPage() {
  return (
    <div className="bg-earth-50 min-h-screen">
      {/* Header */}
      <section className="bg-hero-gradient py-14 md:py-18 border-b border-earth-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Knowledge base
          </p>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-warrior-dark mb-3">
            The CycleWarrior Library
          </h1>
          <p className="text-warrior-dark/60 text-lg max-w-xl">
            Expert cycling, fitness, and nutrition articles to fuel your transformation.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category filters */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                cat === "All"
                  ? "bg-sky-500 text-white shadow-sm"
                  : "bg-white border border-earth-200 text-warrior-dark/60 hover:text-warrior-dark hover:border-earth-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="card hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col"
            >
              <div className="w-full h-36 rounded-xl bg-gradient-to-br from-earth-100 to-sky-50 flex items-center justify-center text-5xl mb-4">
                {article.emoji}
              </div>

              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[article.categoryColor]}`}>
                  {article.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-warrior-dark/40">
                  <Clock className="w-3 h-3" />
                  {article.readTime}
                </span>
                {!article.free && (
                  <span className="ml-auto flex items-center gap-1 text-xs text-earth-500 bg-earth-100 px-2 py-0.5 rounded-full">
                    <Lock className="w-3 h-3" />
                    Warrior
                  </span>
                )}
              </div>

              <h2 className="font-display font-semibold text-base text-warrior-dark leading-snug mb-2 flex-1">
                {article.title}
              </h2>
              <p className="text-sm text-warrior-dark/55 leading-relaxed mb-4">
                {article.excerpt}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-earth-100">
                <span className="text-xs text-warrior-dark/35">{article.date}</span>
                <Link
                  href={article.free ? `/articles/${article.slug}` : "/pricing"}
                  className="text-sm font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1 transition-colors"
                >
                  {article.free ? "Read" : "Unlock"}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
