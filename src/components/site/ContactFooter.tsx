import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Phone, Mail, Clock, Instagram, Twitter, Facebook, Youtube, Dumbbell } from "lucide-react";

export function ContactFooter() {
  return (
    <>
      <section id="contact" className="py-24 md:py-32 bg-card/30 border-t border-border/60">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-primary">Get In Touch</span>
              <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold uppercase">
                Ready to <span className="text-gradient-primary">start?</span>
              </h2>
              <p className="mt-4 text-muted-foreground text-lg">
                Drop by, call, or send a message. Your first week is on us.
              </p>

              <div className="mt-10 space-y-5">
                {[
                  { icon: MapPin, label: "Visit", value: "212 Iron Street, Downtown District" },
                  { icon: Phone, label: "Call", value: "+1 (555) 123-4567" },
                  { icon: Mail, label: "Email", value: "hello@ironforge.gym" },
                  { icon: Clock, label: "Hours", value: "Mon–Fri 5am–11pm · Sat–Sun 7am–9pm" },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-4">
                    <div className="rounded-lg bg-primary/15 p-3 text-primary">
                      <c.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-widest text-muted-foreground font-bold">{c.label}</div>
                      <div className="text-base mt-0.5">{c.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="rounded-3xl border border-border bg-background p-8 shadow-elegant space-y-5"
            >
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" placeholder="+1 555 ..." />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="msg">Message</Label>
                <Textarea id="msg" rows={5} placeholder="Tell us about your goals..." />
              </div>
              <Button variant="hero" size="lg" className="w-full">Send Message</Button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background">
        <div className="container mx-auto px-4 md:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center gap-2 font-display text-xl font-bold uppercase tracking-wider">
                <Dumbbell className="h-6 w-6 text-primary" />
                <span>Iron<span className="text-primary">Forge</span></span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground max-w-sm">
                The city's most intense training ground. Built for those who refuse to settle.
              </p>
              <div className="mt-5 flex gap-3">
                {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                  <a key={i} href="#" aria-label="Social" className="rounded-full border border-border p-2.5 hover:border-primary hover:text-primary transition-colors">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-display font-bold uppercase tracking-wider text-sm">Explore</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><a href="#programs" className="hover:text-primary">Programs</a></li>
                <li><a href="#trainers" className="hover:text-primary">Trainers</a></li>
                <li><a href="#schedule" className="hover:text-primary">Schedule</a></li>
                <li><a href="#pricing" className="hover:text-primary">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display font-bold uppercase tracking-wider text-sm">Company</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary">About</a></li>
                <li><a href="#" className="hover:text-primary">Careers</a></li>
                <li><a href="#" className="hover:text-primary">Blog</a></li>
                <li><a href="#contact" className="hover:text-primary">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <div>© {new Date().getFullYear()} IronForge Gym. All rights reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary">Privacy</a>
              <a href="#" className="hover:text-primary">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
