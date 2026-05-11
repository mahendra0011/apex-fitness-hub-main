import { Instagram, Twitter, Star } from "lucide-react";
import t1 from "@/assets/trainer-1.jpg";
import t2 from "@/assets/trainer-2.jpg";
import t3 from "@/assets/trainer-3.jpg";

const trainers = [
  { name: "Marcus Reed", role: "Strength Coach", img: t1, exp: "10y", spec: "Powerlifting · Hypertrophy", rating: 4.9 },
  { name: "Sofia Cruz", role: "HIIT & Conditioning", img: t2, exp: "7y", spec: "Fat Loss · Athletic Performance", rating: 5.0 },
  { name: "Jordan Blake", role: "Mobility & Yoga", img: t3, exp: "8y", spec: "Recovery · Flexibility", rating: 4.8 },
];

export function Trainers() {
  return (
    <section id="trainers" className="py-24 md:py-32 bg-card/30 border-y border-border/60">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-bold uppercase tracking-widest text-primary">Elite Coaches</span>
          <h2 className="mt-3 font-display text-4xl md:text-6xl font-bold uppercase">
            Meet your <span className="text-gradient-primary">trainers</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Certified, experienced, relentless. Our coaches don't just show up — they show out.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {trainers.map((t) => (
            <article
              key={t.name}
              className="group relative overflow-hidden rounded-2xl bg-background border border-border hover:border-primary/60 transition-all duration-500"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={t.img}
                  alt={t.name}
                  loading="lazy"
                  width={768}
                  height={1024}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

                <div className="absolute top-4 left-4 flex items-center gap-1 rounded-full bg-background/80 backdrop-blur px-3 py-1">
                  <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                  <span className="text-xs font-bold">{t.rating}</span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs uppercase tracking-widest text-primary font-bold">{t.role}</p>
                  <h3 className="font-display text-2xl font-bold uppercase mt-1">{t.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{t.spec}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">{t.exp} experience</span>
                    <div className="flex gap-2">
                      <a href="#" aria-label="Instagram" className="rounded-full bg-primary/10 p-2 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Instagram className="h-4 w-4" />
                      </a>
                      <a href="#" aria-label="Twitter" className="rounded-full bg-primary/10 p-2 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Twitter className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
