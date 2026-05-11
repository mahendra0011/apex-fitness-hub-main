import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
  {
    name: "Starter",
    price: 29,
    desc: "Perfect for beginners testing the waters.",
    features: ["Gym access (off-peak)", "2 group classes / week", "Locker room access", "Fitness assessment"],
  },
  {
    name: "Pro",
    price: 59,
    desc: "Our most popular plan. Built for results.",
    features: ["24/7 unlimited gym access", "Unlimited group classes", "1 personal training session/mo", "Diet consultation", "Progress tracking app"],
    popular: true,
  },
  {
    name: "Elite",
    price: 99,
    desc: "All-in. Total transformation experience.",
    features: ["Everything in Pro", "4 personal training sessions/mo", "Custom nutrition plan", "Recovery & sauna access", "Guest passes (2/mo)"],
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 relative">
      <div className="absolute inset-x-0 top-0 h-96 bg-[image:var(--gradient-radial-red)] opacity-60 pointer-events-none" />
      <div className="container relative mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-bold uppercase tracking-widest text-primary">Membership</span>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold uppercase">
            Choose your <span className="text-gradient-primary">level</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            No contracts. Cancel anytime. First week on us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-2xl border p-8 transition-all hover:-translate-y-2 duration-300 ${
                p.popular
                  ? "border-primary bg-card shadow-glow scale-[1.02]"
                  : "border-border bg-card/60 backdrop-blur"
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-primary px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground shadow-glow">
                  Most Popular
                </div>
              )}
              <h3 className="font-display text-2xl font-bold uppercase">{p.name}</h3>
              <p className="text-sm text-muted-foreground mt-2 min-h-[40px]">{p.desc}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-6xl font-bold text-gradient-primary">${p.price}</span>
                <span className="text-muted-foreground text-sm">/month</span>
              </div>

              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={p.popular ? "hero" : "outlineHero"}
                size="lg"
                className="w-full mt-8"
              >
                Get {p.name}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
