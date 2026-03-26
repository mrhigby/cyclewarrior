import Link from "next/link";
import { Bike, Instagram, Youtube, Twitter } from "lucide-react";

const footerLinks = {
  Ride: [
    { label: "Workout Plans", href: "/workouts" },
    { label: "Training Tips", href: "/articles/training" },
    { label: "Gear Reviews", href: "/articles/gear" },
    { label: "Routes", href: "/routes" },
  ],
  Nutrition: [
    { label: "Meal Plans", href: "/nutrition/meal-plans" },
    { label: "Diet Tips", href: "/nutrition/tips" },
    { label: "Supplements", href: "/nutrition/supplements" },
    { label: "Recipes", href: "/nutrition/recipes" },
  ],
  Community: [
    { label: "Forum", href: "/community" },
    { label: "Challenges", href: "/challenges" },
    { label: "Success Stories", href: "/stories" },
    { label: "Leaderboard", href: "/leaderboard" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/articles" },
    { label: "Contact", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-warrior-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center">
                <Bike className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl">
                Cycle<span className="text-sky-400">Warrior</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-5">
              Ride. Lose. Win. Your journey to a fitter life starts in the saddle.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-sky-500 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-sky-500 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" aria-label="X / Twitter" className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-sky-500 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className="font-display font-semibold text-sm text-white/80 uppercase tracking-wider mb-4">
                {group}
              </h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} CycleWarrior. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/40">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
