import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Activity } from "lucide-react";

function classify(bmi: number) {
  if (bmi < 18.5) return { label: "Underweight", color: "text-blue-400" };
  if (bmi < 25) return { label: "Healthy", color: "text-green-400" };
  if (bmi < 30) return { label: "Overweight", color: "text-yellow-400" };
  return { label: "Obese", color: "text-primary" };
}

export function BmiCalculator() {
  const [height, setHeight] = useState("175");
  const [weight, setWeight] = useState("75");

  const h = parseFloat(height) / 100;
  const w = parseFloat(weight);
  const bmi = h > 0 && w > 0 ? w / (h * h) : 0;
  const cls = bmi > 0 ? classify(bmi) : null;

  return (
    <section className="py-24 md:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-primary">Know Your Number</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold uppercase">
              Quick <span className="text-gradient-primary">BMI</span> Check
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Your starting point matters. Calculate your BMI and let our coaches build a plan
              that takes you exactly where you want to go.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
              <li>• Personalized recommendations from certified trainers</li>
              <li>• Free body composition analysis on your first visit</li>
              <li>• Track progress weekly inside the IronForge app</li>
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-elegant relative overflow-hidden">
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="rounded-lg bg-gradient-primary p-2 text-primary-foreground shadow-glow">
                  <Activity className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold uppercase">BMI Calculator</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input id="height" type="number" value={height} onChange={(e) => setHeight(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input id="weight" type="number" value={weight} onChange={(e) => setWeight(e.target.value)} />
                </div>
              </div>

              <div className="mt-8 rounded-2xl bg-background/60 border border-border p-6 text-center">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Your BMI</div>
                <div className="font-display text-6xl font-bold text-gradient-primary mt-2">
                  {bmi > 0 ? bmi.toFixed(1) : "--"}
                </div>
                {cls && (
                  <div className={`mt-2 text-sm font-bold uppercase tracking-widest ${cls.color}`}>
                    {cls.label}
                  </div>
                )}
              </div>

              <Button variant="hero" size="lg" className="w-full mt-6">
                Get My Custom Plan
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
