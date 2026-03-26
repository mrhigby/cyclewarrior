import Link from "next/link";
import { ArrowRight, Clock, Lock } from "lucide-react";

const articles = [
  {
    slug: "cycling-for-weight-loss-beginners",
    category: "Weight Loss",
    categoryColor: "sky",
    title: "How to Lose 20 Pounds Through Cycling (A Complete Beginner's Guide)",
    excerpt:
      "Everything you need to know about using cycling as your primary weight-loss tool — frequency, intensity, and the nutrition habits that make it stick.",
    readTime: "8 min",
    free: true,
    emoji: "🚴",
  },
  {
    slug: "best-foods-before-cycling",
    category: "Nutrition",
    categoryColor: "forest",
    title: "What to Eat Before, During, and After a Ride to Burn More Fat",
    excerpt:
      "Fuel your rides with precision. Learn exactly what to eat at each stage to maximize fat oxidation without bonking on the road.",
    readTime: "6 min",
    free: false,
    emoji: "🥗",
  },
  {
    slug: "interval-training-fat-loss",
    category: "Training",
    categoryColor: "earth",
    title: "High-Intensity Intervals on a Bike: The Fastest Path to a Leaner Body",
    excerpt:
      "HIIT cycling burns 30% more calories than steady-state rides. Here's a science-backed 8-week program you can start today.",
    readTime: "10 min",
    free: false,
    emoji: "⚡",
  },
];

const categoryColors: Record<string, string> = {
  sky: "bg-sky-50 text-sky-600",
  forest: "bg-forest-50 text-forest-700",
  earth: "bg-earth-100 text-earth-600",
};

export default function ArticlesPreviewSection() {
  return (
    <section className="py-16 md:py-24 bg-earth-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-2">
              Learn & grow
            </p>
            <h2 className="section-title">Latest from the Saddle</h2>
          </div>
          <Link
            href="/articles"
            className="flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700 transition-colors whitespace-nowrap"
          >
            View all articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="card hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col"
            >
              {/* Emoji thumbnail */}
              <div className="w-full h-32 rounded-xl bg-gradient-to-br from-earth-100 to-sky-50 flex items-center justify-center text-5xl mb-5">
                {article.emoji}
              </div>

              {/* Meta */}
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`text-xs font-semibold px-2.5 py-1 rounded-full ${categoryColors[article.categoryColor]}`}
                >
                  {article.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-warrior-dark/40">
                  <Clock className="w-3 h-3" />
                  {article.readTime} read
                </span>
                {!article.free && (
                  <span className="ml-auto flex items-center gap-1 text-xs text-earth-500 bg-earth-100 px-2 py-0.5 rounded-full">
                    <Lock className="w-3 h-3" />
                    Warrior
                  </span>
                )}
              </div>

              <h3 className="font-display font-semibold text-base text-warrior-dark leading-snug mb-2 flex-1">
                {article.title}
              </h3>
              <p className="text-sm text-warrior-dark/55 leading-relaxed mb-4">
                {article.excerpt}
              </p>

              <Link
                href={article.free ? `/articles/${article.slug}` : "/pricing"}
                className={
                  article.free
                    ? "text-sm font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1 transition-colors"
                    : "text-sm font-semibold text-earth-500 hover:text-earth-600 flex items-center gap-1 transition-colors"
                }
              >
                {article.free ? "Read article" : "Unlock with Warrior"}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
