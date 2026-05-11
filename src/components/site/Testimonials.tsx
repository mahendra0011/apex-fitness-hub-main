import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Alex Morgan",
    result: "Lost 28 lbs in 4 months",
    quote: "IronForge changed my life. The coaches actually care, and the energy in this place is unmatched.",
  },
  {
    name: "Priya Patel",
    result: "Squat PR: 225 lbs",
    quote: "I never thought I'd love lifting. Now I can't imagine my week without it. Best decision ever.",
  },
  {
    name: "Daniel Kim",
    result: "Gained 15 lbs muscle",
    quote: "Real equipment, real coaches, real results. No fluff, no gimmicks. Just hard work and growth.",
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-card/30 border-y border-border/60">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-bold uppercase tracking-widest text-primary">Transformations</span>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold uppercase">
            Real people. <span className="text-gradient-primary">Real results.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="relative rounded-2xl border border-border bg-background p-8 hover:border-primary/40 transition-colors"
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-primary/15" />
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="mt-4 text-base leading-relaxed">"{t.quote}"</blockquote>
              <figcaption className="mt-6 pt-6 border-t border-border">
                <div className="font-display font-bold uppercase tracking-wide">{t.name}</div>
                <div className="text-xs text-primary uppercase tracking-widest mt-1">{t.result}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
