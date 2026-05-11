import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Athlete lifting heavy barbell in red-lit gym"
          width={1920}
          height={1280}
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[image:var(--gradient-hero)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8 pt-24">
        <div className="max-w-2xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
            New Year, New You — 30% Off
          </span>

          <h1 className="mt-6 font-display text-5xl md:text-7xl lg:text-8xl font-bold uppercase leading-[0.95]">
            Sweat. <br />
            Sacrifice.<br />
            <span className="text-gradient-primary">Succeed.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Push past your limits at IronForge — the city's most intense training ground.
            Elite coaches, premium equipment, real results.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="hero" size="xl" className="group">
              Start Your Journey
              <ArrowRight className="transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outlineHero" size="xl" className="group">
              <Play className="fill-current" />
              Watch Tour
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-6 max-w-xl">
            {[
              { n: "12K+", l: "Active Members" },
              { n: "50+", l: "Expert Trainers" },
              { n: "98%", l: "Goals Achieved" },
            ].map((s) => (
              <div key={s.l}>
                <div className="font-display text-3xl md:text-4xl font-bold text-gradient-primary">{s.n}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
