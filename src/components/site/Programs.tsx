import { Dumbbell, Heart, Flower2, User, Flame, Salad } from "lucide-react";
import strengthImg from "@/assets/program-strength.jpg";
import cardioImg from "@/assets/program-cardio.jpg";
import yogaImg from "@/assets/program-yoga.jpg";
import { Button } from "@/components/ui/button";

const programs = [
  { icon: Dumbbell, title: "Strength Training", desc: "Build raw power with progressive overload programs.", img: strengthImg, price: "$49/mo" },
  { icon: Heart, title: "Cardio & HIIT", desc: "Torch calories with high-intensity interval workouts.", img: cardioImg, price: "$39/mo" },
  { icon: Flower2, title: "Yoga & Mobility", desc: "Recover, breathe, and unlock your range of motion.", img: yogaImg, price: "$29/mo" },
];

const extras = [
  { icon: User, title: "Personal Training", desc: "1-on-1 coaching tailored to your goals." },
  { icon: Flame, title: "Weight Loss Plans", desc: "Science-backed programs that deliver results." },
  { icon: Salad, title: "Diet Consultation", desc: "Custom nutrition plans from certified dietitians." },
];

export function Programs() {
  return (
    <section id="programs" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-2xl mb-16">
          <span className="text-sm font-bold uppercase tracking-widest text-primary">Our Programs</span>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold uppercase">
            Train smarter. <br /><span className="text-gradient-primary">Get stronger.</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            From raw strength to mindful flow — find the program that pushes you forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {programs.map((p) => (
            <article
              key={p.title}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/60 hover:-translate-y-1 duration-300"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/60 to-transparent" />
                <div className="absolute top-4 right-4 rounded-full bg-primary/90 backdrop-blur px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary-foreground">
                  {p.price}
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-primary/15 p-2 text-primary">
                    <p.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold uppercase">{p.title}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{p.desc}</p>
                <Button variant="ghost" className="mt-4 px-0 text-primary hover:bg-transparent hover:text-primary-glow">
                  Join Now →
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {extras.map((e) => (
            <div
              key={e.title}
              className="group flex items-start gap-4 rounded-xl border border-border bg-card/50 p-5 backdrop-blur hover:border-primary/40 hover:bg-card transition-all"
            >
              <div className="rounded-lg bg-gradient-primary p-2.5 text-primary-foreground shadow-glow">
                <e.icon className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display font-bold uppercase tracking-wide">{e.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{e.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
