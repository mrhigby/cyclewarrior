import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "CycleWarrior — Ride. Lose. Win.",
    template: "%s | CycleWarrior",
  },
  description:
    "CycleWarrior is your ultimate guide to weight loss and fitness through cycling and smart nutrition. Join thousands of riders transforming their lives.",
  keywords: ["cycling", "weight loss", "fitness", "cycling diet", "bike fitness", "cyclewarrior"],
  openGraph: {
    title: "CycleWarrior — Ride. Lose. Win.",
    description: "Transform your body through cycling and smart nutrition.",
    siteName: "CycleWarrior",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
