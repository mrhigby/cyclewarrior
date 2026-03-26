const steps = [
  {
    step: "01",
    emoji: "📝",
    title: "Create Your Free Account",
    description:
      "Sign up in 30 seconds. Tell us your cycling experience, weight goal, and how much time you can ride each week.",
  },
  {
    step: "02",
    emoji: "🗓️",
    title: "Get Your Custom Plan",
    description:
      "We build a cycling + nutrition plan matched to your goals — whether you want to drop 10 lbs or ride a century.",
  },
  {
    step: "03",
    emoji: "🚴",
    title: "Ride, Eat, Track",
    description:
      "Follow guided workouts, log your meals, and track progress daily. Every ride counts toward your transformation.",
  },
  {
    step: "04",
    emoji: "🏆",
    title: "Celebrate Your Wins",
    description:
      "Hit milestones, earn badges, and share your journey with the community. Real results, real recognition.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sky-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Simple by design
          </p>
          <h2 className="section-title">How CycleWarrior Works</h2>
          <p className="section-subtitle mx-auto text-center mt-4">
            Four steps from sign-up to transformation. No complicated gear required — just you, your
            bike, and a plan.
          </p>
        </div>

        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-earth-200 via-sky-200 to-earth-200" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <div key={step.step} className="relative text-center">
                {/* Circle */}
                <div className="relative inline-flex w-16 h-16 rounded-full bg-gradient-to-br from-sky-50 to-earth-100 border-2 border-earth-200 items-center justify-center text-2xl mb-5 mx-auto shadow-sm">
                  {step.emoji}
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-sky-500 text-white text-xs font-bold flex items-center justify-center font-display">
                    {i + 1}
                  </span>
                </div>

                <h3 className="font-display font-semibold text-base text-warrior-dark mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-warrior-dark/55 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
