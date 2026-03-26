import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="py-16 md:py-24 bg-warrior-dark overflow-hidden relative">
      {/* Decorations */}
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-sky-500/10 blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-earth-400/10 blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="text-5xl mb-6">🚴</div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-5">
          Your best ride starts{" "}
          <span className="text-sky-400">today.</span>
        </h2>
        <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-xl mx-auto">
          Join 12,400+ cyclists who are transforming their bodies one ride at a time. It&apos;s free to start — no excuses.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/auth/signup" className="btn-warrior text-base px-8 py-4 gap-2">
            Join Free Today
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/articles"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/20 text-white font-semibold text-base hover:bg-white/10 transition-colors"
          >
            Browse Free Content
          </Link>
        </div>
      </div>
    </section>
  );
}
