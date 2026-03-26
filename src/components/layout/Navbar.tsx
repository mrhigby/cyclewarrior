"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Bike, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Articles", href: "/articles" },
  { label: "Workouts", href: "/workouts" },
  { label: "Nutrition", href: "/nutrition" },
  { label: "Community", href: "/community" },
  { label: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-earth-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center shadow-md group-hover:shadow-sky-200 transition-shadow">
              <Bike className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl text-warrior-dark tracking-tight">
              Cycle<span className="text-sky-500">Warrior</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-warrior-dark/70 hover:text-warrior-dark hover:bg-earth-50 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/auth/login"
              className="text-sm font-medium text-warrior-dark/70 hover:text-warrior-dark transition-colors px-3 py-2"
            >
              Sign in
            </Link>
            <Link href="/auth/signup" className="btn-warrior text-sm px-5 py-2.5">
              Join Free
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-warrior-dark/70 hover:text-warrior-dark hover:bg-earth-50 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "md:hidden border-t border-earth-100 bg-white/95 backdrop-blur-md overflow-hidden transition-all duration-300",
          mobileOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block px-4 py-3 rounded-xl text-sm font-medium text-warrior-dark/70 hover:text-warrior-dark hover:bg-earth-50 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-earth-100 mt-3 space-y-2">
            <Link
              href="/auth/login"
              className="block w-full text-center px-4 py-3 rounded-xl text-sm font-medium text-warrior-dark border border-earth-200 hover:bg-earth-50 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              Sign in
            </Link>
            <Link
              href="/auth/signup"
              className="btn-warrior w-full text-sm py-3"
              onClick={() => setMobileOpen(false)}
            >
              Join Free — Be a Rider
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
